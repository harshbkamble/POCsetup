import { useState, useEffect } from 'react'
import PreviewQuestion from './PreviewQuestion'

export default function LivePreviewPanel({ visiblePages, answers, onAnswerChange, questionCount, saveMessage, surveySettings }) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0)

  const isMultiPage = surveySettings?.mode === 'multi_page'
  const allVisibleQuestions = visiblePages.flatMap(page => page.questions)

  // Chunk questions by 5 for multi-page mode
  const chunkedPages = []
  if (isMultiPage) {
    for (let i = 0; i < allVisibleQuestions.length; i += 5) {
      chunkedPages.push({
        title: `Page ${chunkedPages.length + 1}`,
        questions: allVisibleQuestions.slice(i, i + 5)
      })
    }
  }

  const activePages = isMultiPage ? chunkedPages : visiblePages

  // Ensure currentPageIndex stays within bounds if pages change
  useEffect(() => {
    if (currentPageIndex >= activePages.length && activePages.length > 0) {
      setCurrentPageIndex(activePages.length - 1)
    }
  }, [activePages.length, currentPageIndex])

  function handleNext() {
    if (currentPageIndex < activePages.length - 1) {
      setCurrentPageIndex(currentPageIndex + 1)
    }
  }

  function handleBack() {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1)
    }
  }

  return (
    <aside className="panel h-fit">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="panel-title">Live Preview Flow</h2>
        <span className="status-pill">{questionCount} questions</span>
      </div>
      <p className="mt-1 text-sm text-slate-600">{saveMessage}</p>
      
      {surveySettings?.showProgress && isMultiPage && activePages.length > 0 && (
        <p className="mt-2 text-xs font-bold text-slate-500">
          Page {currentPageIndex + 1} of {activePages.length}
        </p>
      )}

      <div className="mt-4 space-y-4">
        {allVisibleQuestions.length === 0 ? (
          <p className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
            No questions match the current answers.
          </p>
        ) : isMultiPage ? (
          // MULTI PAGE MODE (Chunked)
          <section className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{activePages[currentPageIndex]?.title}</p>
            </div>
            <div className="space-y-3">
              {activePages[currentPageIndex]?.questions.map((question) => (
                <div key={question.questionId}>
                  {question.logic?.some((rule) => rule.dependsOn) && (
                    <span className="mb-2 inline-flex status-pill">Conditional Question</span>
                  )}
                  <PreviewQuestion
                    question={question}
                    value={answers[question.questionId]}
                    onChange={(value) => onAnswerChange(question.questionId, value)}
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between gap-3 border-t border-slate-200 pt-4">
              <button 
                className="btn-secondary" 
                onClick={handleBack} 
                disabled={currentPageIndex === 0}
              >
                Back
              </button>
              <button 
                className="btn-primary" 
                onClick={handleNext}
                disabled={currentPageIndex === activePages.length - 1}
              >
                Next
              </button>
            </div>
          </section>
        ) : (
          // SINGLE PAGE MODE (All questions flattened)
          <section className="rounded-md border border-slate-200 bg-slate-50 p-3">
            <div className="space-y-6">
              {allVisibleQuestions.map((question) => (
                <div key={question.questionId}>
                  {question.logic?.some((rule) => rule.dependsOn) && (
                    <span className="mb-2 inline-flex status-pill">Conditional Question</span>
                  )}
                  <PreviewQuestion
                    question={question}
                    value={answers[question.questionId]}
                    onChange={(value) => onAnswerChange(question.questionId, value)}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </aside>
  )
}
