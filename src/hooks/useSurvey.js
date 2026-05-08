import { useMemo, useState } from 'react'
import { blankQuestion, optionBasedTypes, textTypes } from '../data/surveyConfig'

function getInitialSurvey(starterSurvey) {
  const saved = localStorage.getItem('survey-builder-draft')
  if (saved) {
    try {
      return JSON.parse(saved)
    } catch (e) {
      console.error('Failed to load draft survey', e)
    }
  }
  return starterSurvey
}

export function useSurvey(starterSurvey) {
  const [survey, setSurvey] = useState(() => getInitialSurvey(starterSurvey))
  
  const [selected, setSelected] = useState(() => {
    const initialSurvey = getInitialSurvey(starterSurvey)
    return {
      pageId: initialSurvey.pages[0]?.pageId,
      questionId: initialSurvey.pages[0]?.questions?.[0]?.questionId,
    }
  })
  
  const [previewAnswers, setPreviewAnswers] = useState({})
  const [saveMessage, setSaveMessage] = useState(() => {
    return localStorage.getItem('survey-builder-draft') 
      ? 'Draft loaded from storage.' 
      : 'Draft not saved yet.'
  })

  const selectedPage = survey.pages.find((page) => page.pageId === selected.pageId) || survey.pages[0]
  const selectedQuestion = selectedPage.questions.find((question) => question.questionId === selected.questionId) || selectedPage.questions[0]
  const allQuestions = useMemo(() => getAllQuestions(survey), [survey])

  const questionCount = useMemo(
    () => survey.pages.reduce((total, page) => total + page.questions.length, 0),
    [survey.pages],
  )

  const visiblePreviewPages = useMemo(
    () => buildVisiblePreviewPages(survey, previewAnswers, allQuestions),
    [allQuestions, previewAnswers, survey],
  )

  function updateSurveyField(field, value) {
    setSurvey((current) => ({ ...current, [field]: value }))
  }

  function updateSettings(field, value) {
    setSurvey((current) => ({
      ...current,
      settings: { ...current.settings, [field]: value },
    }))
  }

  function updatePageTitle(pageId, title) {
    setSurvey((current) => ({
      ...current,
      pages: current.pages.map((page) => (page.pageId === pageId ? { ...page, title } : page)),
    }))
  }

  function updateQuestion(pageId, questionId, patch) {
    const typePatch = patch.type ? getTypeDefaults(patch.type) : {}

    setSurvey((current) => ({
      ...current,
      pages: current.pages.map((page) =>
        page.pageId === pageId
          ? {
              ...page,
              questions: page.questions.map((question) =>
                question.questionId === questionId ? { ...question, ...typePatch, ...patch } : question,
              ),
            }
          : page,
      ),
    }))
  }

  function addQuestion(type = 'multiple_choice') {
    const question = blankQuestion(type)

    setSurvey((current) => ({
      ...current,
      pages: current.pages.map((page) =>
        page.pageId === selectedPage.pageId ? { ...page, questions: [...page.questions, question] } : page,
      ),
    }))
    setSelected({ pageId: selectedPage.pageId, questionId: question.questionId })
  }

  function deleteQuestion() {
    if (questionCount === 1) return

    const selectedIndex = selectedPage.questions.findIndex((question) => question.questionId === selectedQuestion.questionId)
    const fallbackQuestion = selectedPage.questions[selectedIndex - 1] || selectedPage.questions[selectedIndex + 1]
    const fallbackPage = fallbackQuestion ? selectedPage : survey.pages.find((page) => page.pageId !== selectedPage.pageId)

    setSurvey((current) => ({
      ...current,
      pages: current.pages
        .map((page) =>
          page.pageId === selectedPage.pageId
            ? { ...page, questions: page.questions.filter((question) => question.questionId !== selectedQuestion.questionId) }
            : page,
        )
        .filter((page) => page.questions.length > 0),
    }))

    if (fallbackQuestion) setSelected({ pageId: selectedPage.pageId, questionId: fallbackQuestion.questionId })
    else if (fallbackPage) setSelected({ pageId: fallbackPage.pageId, questionId: fallbackPage.questions[0].questionId })
  }

  function duplicateQuestion() {
    const copiedQuestion = {
      ...selectedQuestion,
      questionId: crypto.randomUUID(),
      title: `${selectedQuestion.title} copy`,
    }
    const selectedIndex = selectedPage.questions.findIndex((question) => question.questionId === selectedQuestion.questionId)

    setSurvey((current) => ({
      ...current,
      pages: current.pages.map((page) => {
        if (page.pageId !== selectedPage.pageId) return page
        const questions = [...page.questions]
        questions.splice(selectedIndex + 1, 0, copiedQuestion)
        return { ...page, questions }
      }),
    }))
    setSelected({ pageId: selectedPage.pageId, questionId: copiedQuestion.questionId })
  }

  function moveQuestion(direction) {
    const selectedIndex = selectedPage.questions.findIndex((question) => question.questionId === selectedQuestion.questionId)
    const nextIndex = selectedIndex + direction

    if (nextIndex < 0 || nextIndex >= selectedPage.questions.length) return

    const reordered = [...selectedPage.questions]
    const [question] = reordered.splice(selectedIndex, 1)
    reordered.splice(nextIndex, 0, question)

    setSurvey((current) => ({
      ...current,
      pages: current.pages.map((page) => (page.pageId === selectedPage.pageId ? { ...page, questions: reordered } : page)),
    }))
  }

  function addPage() {
    const question = blankQuestion('short_text')
    const page = {
      pageId: crypto.randomUUID(),
      title: `Page ${survey.pages.length + 1}`,
      questions: [question],
    }

    setSurvey((current) => ({ ...current, pages: [...current.pages, page] }))
    setSelected({ pageId: page.pageId, questionId: question.questionId })
  }

  function saveDraft() {
    const draft = { ...survey, status: 'draft' }
    localStorage.setItem('survey-builder-draft', JSON.stringify(draft))
    setSurvey(draft)
    setSaveMessage(`Draft saved with ${questionCount} question${questionCount === 1 ? '' : 's'}.`)
  }

  function togglePublish() {
    setSurvey((current) => ({
      ...current,
      status: current.status === 'published' ? 'draft' : 'published',
    }))
  }

  function updatePreviewAnswer(questionId, value) {
    setPreviewAnswers((current) => ({ ...current, [questionId]: value }))
  }

  function replaceSurvey(newSurvey) {
    setSurvey(newSurvey)
    // Select the first question of the new survey
    if (newSurvey.pages.length > 0 && newSurvey.pages[0].questions.length > 0) {
      setSelected({
        pageId: newSurvey.pages[0].pageId,
        questionId: newSurvey.pages[0].questions[0].questionId
      })
    }
  }

  return {
    survey,
    selected,
    setSelected,
    previewAnswers,
    saveMessage,
    selectedPage,
    selectedQuestion,
    allQuestions,
    questionCount,
    visiblePreviewPages,
    updateSurveyField,
    updateSettings,
    updatePageTitle,
    updateQuestion,
    addQuestion,
    deleteQuestion,
    duplicateQuestion,
    moveQuestion,
    addPage,
    saveDraft,
    togglePublish,
    updatePreviewAnswer,
    replaceSurvey,
  }
}

// Helpers
function getTypeDefaults(type) {
  return {
    placeholder: textTypes.includes(type) ? 'Type your answer here' : '',
    options: optionBasedTypes.includes(type) ? ['Option 1', 'Option 2'] : [],
    characterLimit: type === 'short_text' ? 80 : type === 'long_text' ? 300 : '',
  }
}

function getAllQuestions(survey) {
  return survey.pages.flatMap((page) => page.questions.map((question) => ({ ...question, pageTitle: page.title })))
}

function isQuestionVisible(question, answers) {
  if (!question.logic || question.logic.length === 0) return true;
  
  const questionRules = question.logic.filter((rule) => rule.dependsOn);
  if (questionRules.length === 0) return true;
  
  return questionRules.some((rule) => {
    const answer = answers[rule.dependsOn];
    if (!answer) return false;
    
    const ruleEquals = String(rule.equals).toLowerCase();
    
    if (Array.isArray(answer)) {
      return answer.some(a => String(a).toLowerCase() === ruleEquals);
    }
    return String(answer).toLowerCase() === ruleEquals;
  });
}

function buildVisiblePreviewPages(survey, answers, allQuestions) {
  return survey.pages
    .map((page) => {
      const visibleQuestions = page.questions.filter((q) => isQuestionVisible(q, answers));
      return {
        ...page,
        isConditional: false,
        questions: visibleQuestions,
      };
    })
    .filter((page) => page.questions.length > 0)
}
