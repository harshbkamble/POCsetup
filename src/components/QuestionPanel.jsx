import PropertiesPanel from './PropertiesPanel'

export default function QuestionPanel({
  selectedPage,
  selectedQuestion,
  questionTypes,
  allQuestions,
  onAddQuestion,
  onMoveQuestion,
  onDuplicateQuestion,
  onDeleteQuestion,
  onUpdateQuestion,
}) {
  return (
    <div className="space-y-4">
      <div className="panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="panel-title">Question Panel</h2>
            <p className="text-sm text-slate-600">Add, duplicate, delete, reorder, and configure questions.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <select className="field compact" onChange={(event) => onAddQuestion(event.target.value)} value="">
              <option value="" disabled>Add question</option>
              {questionTypes.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
            </select>
            <button className="btn-secondary" onClick={() => onMoveQuestion(-1)}>Move up</button>
            <button className="btn-secondary" onClick={() => onMoveQuestion(1)}>Move down</button>
            <button className="btn-secondary" onClick={onDuplicateQuestion}>Duplicate</button>
            <button className="btn-danger" onClick={onDeleteQuestion}>Delete</button>
          </div>
        </div>
      </div>

      {selectedQuestion && (
        <div className="mt-4">
          <PropertiesPanel
            question={selectedQuestion}
            pageId={selectedPage.pageId}
            questionTypes={questionTypes}
            onUpdateQuestion={onUpdateQuestion}
          />
        </div>
      )}
    </div>
  )
}
