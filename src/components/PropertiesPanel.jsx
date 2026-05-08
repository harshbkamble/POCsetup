export default function PropertiesPanel({ question, pageId, questionTypes, onUpdateQuestion }) {
  if (!question) return null

  return (
    <div className="w-full rounded-md border border-slate-200 bg-white p-4">
      <label className="field-label">Question title</label>
      <input className="field" value={question.title} onChange={(event) => onUpdateQuestion(pageId, question.questionId, { title: event.target.value })} />

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="field-label">Question type</label>
          <select
            className="field"
            value={question.type}
            onChange={(event) => onUpdateQuestion(pageId, question.questionId, { type: event.target.value })}
          >
            {questionTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
          </select>
        </div>
        <label className="toggle-row">
          <input type="checkbox" checked={question.required} onChange={(event) => onUpdateQuestion(pageId, question.questionId, { required: event.target.checked })} />
          Required question
        </label>
      </div>

      <label className="field-label mt-3">Placeholder text</label>
      <input className="field" value={question.placeholder} onChange={(event) => onUpdateQuestion(pageId, question.questionId, { placeholder: event.target.value })} />

      {(question.type === 'short_text' || question.type === 'long_text') && (
        <>
          <label className="field-label mt-3">Character limit</label>
          <input className="field" type="number" value={question.characterLimit} onChange={(event) => onUpdateQuestion(pageId, question.questionId, { characterLimit: Number(event.target.value) })} />
        </>
      )}

      {['multiple_choice', 'checkbox', 'dropdown'].includes(question.type) && (
        <div className="mt-3">
          <label className="field-label">Option editing</label>
          {question.options.map((option, index) => (
            <input
              key={`${question.questionId}-${index}`}
              className="field mt-2"
              value={option}
              onChange={(event) => {
                const nextOptions = [...question.options]
                nextOptions[index] = event.target.value
                onUpdateQuestion(pageId, question.questionId, { options: nextOptions })
              }}
            />
          ))}
          <button className="btn-secondary mt-2" onClick={() => onUpdateQuestion(pageId, question.questionId, { options: [...question.options, `Option ${question.options.length + 1}`] })}>
            Add option
          </button>
        </div>
      )}
    </div>
  )
}
