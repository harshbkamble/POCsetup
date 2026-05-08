import { questionTypes } from '../data/surveyConfig'

const mockAiJson = (topic) => ({
  title: topic.toLowerCase().includes('employee')
    ? 'Employee Satisfaction Pulse Survey'
    : topic.toLowerCase().includes('restaurant')
      ? 'Restaurant Customer Feedback Survey'
      : 'AI Generated Feedback Survey',
  description: `Generated survey for: ${topic}. It starts broad, then adapts follow-up questions based on the respondent profile.`,
  settings: { mode: 'multi_page', collectEmail: false, showProgress: true },
  pages: [
    {
      pageId: 'page-1',
      title: 'Core Feedback',
      questions: [
        {
          questionId: 'q-ai-1',
          type: 'multiple_choice',
          title: 'Which respondent profile fits you best?',
          required: true,
          placeholder: '',
          options: ['Student', 'Business Owner', 'Working Professional'],
          characterLimit: '',
          logic: [
            { when: 'Student', action: 'show_page', targetPageId: 'page-student-ai' },
            { when: 'Business Owner', action: 'show_page', targetPageId: 'page-business-ai' },
          ],
        },
        {
          questionId: 'q-ai-2',
          type: 'rating',
          title: 'How satisfied are you overall?',
          required: true,
          placeholder: '',
          options: [],
          characterLimit: '',
          logic: [],
        },
        {
          questionId: 'q-ai-3',
          type: 'long_text',
          title: 'What is one thing we should improve first?',
          required: false,
          placeholder: 'Write your suggestion',
          options: [],
          characterLimit: 300,
          logic: [],
        },
      ],
    },
    {
      pageId: 'page-student-ai',
      title: 'Student Follow-up',
      questions: [
        {
          questionId: 'q-ai-student',
          type: 'short_text',
          title: 'What learning or campus need matters most to you?',
          required: false,
          placeholder: 'Example: faster service, better guidance',
          options: [],
          characterLimit: 120,
          logic: [{ dependsOn: 'q-ai-1', equals: 'Student' }],
        },
      ],
    },
    {
      pageId: 'page-business-ai',
      title: 'Business Owner Follow-up',
      questions: [
        {
          questionId: 'q-ai-business',
          type: 'dropdown',
          title: 'What business outcome are you trying to improve?',
          required: true,
          placeholder: 'Select one',
          options: ['Customer retention', 'Revenue growth', 'Team productivity', 'Market insight'],
          characterLimit: '',
          logic: [{ dependsOn: 'q-ai-1', equals: 'Business Owner' }],
        },
      ],
    },
  ],
})

function normalizeGeneratedSurvey(data) {
  const source = data?.title ? data : mockAiJson('general survey')

  return {
    title: source.title || 'AI Generated Survey',
    description: source.description || 'A survey generated from the AI prompt.',
    status: 'draft',
    settings: {
      mode: source.settings?.mode || 'multi_page',
      collectEmail: Boolean(source.settings?.collectEmail),
      showProgress: source.settings?.showProgress !== false,
    },
    pages: (source.pages?.length ? source.pages : mockAiJson('fallback').pages).map((page, pageIndex) => ({
      pageId: page.pageId || `page-${pageIndex + 1}`,
      title: page.title || `Page ${pageIndex + 1}`,
      questions: (page.questions || []).map((question, questionIndex) => ({
        questionId: question.questionId || crypto.randomUUID(),
        type: questionTypes.some((type) => type.value === question.type) ? question.type : 'short_text',
        title: question.title || `Question ${questionIndex + 1}`,
        required: Boolean(question.required),
        placeholder: question.placeholder || '',
        options: Array.isArray(question.options) ? question.options : [],
        characterLimit: question.characterLimit || '',
        logic: Array.isArray(question.logic) ? question.logic : [],
      })),
    })),
  }
}

export async function generateSurveyWithAi(prompt) {
  await new Promise((resolve) => setTimeout(resolve, 550))

  const rawResponse = mockAiJson(prompt)

  return {
    survey: normalizeGeneratedSurvey(rawResponse),
    source: 'mock',
    rawResponse,
  }
}
