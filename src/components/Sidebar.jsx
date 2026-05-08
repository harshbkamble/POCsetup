export default function Sidebar({
  survey,
  selectedQuestion,
  onUpdateSurveyField,
  onUpdateSettings,
  onUpdatePageTitle,
  onSelectQuestion,
  onAddPage,
}) {
  return (
    <aside className="panel h-fit">
      <div className="flex items-center justify-between gap-3">
        <h2 className="panel-title">Survey Flow</h2>
        <span className={`status-pill ${survey.status === 'published' ? 'published' : ''}`}>{survey.status}</span>
      </div>

      <label className="field-label">Survey title</label>
      <input className="field" value={survey.title} onChange={(event) => onUpdateSurveyField('title', event.target.value)} />

      <label className="field-label">Description</label>
      <textarea className="field min-h-20" value={survey.description} onChange={(event) => onUpdateSurveyField('description', event.target.value)} />

      <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
        <h3 className="text-sm font-semibold">Survey settings</h3>
        <label className="field-label">Mode</label>
        <select className="field" value={survey.settings.mode} onChange={(event) => onUpdateSettings('mode', event.target.value)}>
          <option value="multi_page">Multi-step survey</option>
          <option value="single_page">Single page survey</option>
        </select>
        <label className="toggle-row mt-3">
          <input type="checkbox" checked={survey.settings.collectEmail} onChange={(event) => onUpdateSettings('collectEmail', event.target.checked)} />
          Collect email
        </label>
        <label className="toggle-row mt-2">
          <input type="checkbox" checked={survey.settings.showProgress} onChange={(event) => onUpdateSettings('showProgress', event.target.checked)} />
          Show progress
        </label>
      </div>

      <div className="mt-4 space-y-3">
        {survey.pages.map((page) => (
          <div key={page.pageId} className="rounded-md border border-slate-200 bg-slate-50 p-2">
            <input className="field mb-2" value={page.title} onChange={(event) => onUpdatePageTitle(page.pageId, event.target.value)} />
            <div className="space-y-1">
              {page.questions.map((question, index) => (
                <button
                  key={question.questionId}
                  className={`question-link ${selectedQuestion?.questionId === question.questionId ? 'active' : ''}`}
                  onClick={() => onSelectQuestion({ pageId: page.pageId, questionId: question.questionId })}
                >
                  <span>{index + 1}. {question.title || 'Untitled question'}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="btn-secondary mt-3 w-full" onClick={onAddPage}>Add page</button>
    </aside>
  )
}

