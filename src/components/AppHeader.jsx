export default function AppHeader({ status, onSaveDraft, onTogglePublish }) {
  return (
    <header className="mb-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Survey Builder POC</p>
          <h1 className="mt-1 text-3xl font-bold">Survey Builder</h1>
          <p className="mt-2 text-sm text-slate-600">
            Build and configure multi-step surveys with various question types.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={onSaveDraft}>Save draft</button>
          <button className="btn-primary" onClick={onTogglePublish}>
            {status === 'published' ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </div>
    </header>
  )
}

