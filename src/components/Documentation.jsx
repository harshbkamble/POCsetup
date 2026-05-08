export default function Documentation({ survey }) {
  const schemaExample = survey.pages[0]?.questions[0]

  return (
    <div className="panel">
      {/* <h2 className="panel-title">Execution design deliverables</h2>
      <div className="mt-3 grid gap-4 lg:grid-cols-2">
        <div className="doc-box">
          <h3>Complete flow diagram</h3>
          <pre>{`User opens builder
-> Enters AI prompt or starts manually
-> Builder creates pages/questions
-> User edits question type, options, required state
-> User adds logic rules
-> Live preview evaluates answers
-> Save draft stores local JSON
-> Publish toggles status to published

Logic flow:
Answer "Student" on profile question
-> show student page/questions
Answer "Business Owner"
-> show business page/questions`}</pre>
        </div>
        <div className="doc-box">
          <h3>Component structure</h3>
          <ul>
            <li>Sidebar: survey title, description, settings, page/question navigation.</li>
            <li>Question panel: add, duplicate, delete, reorder controls.</li>
            <li>Properties panel: type, required, placeholder, options, character limit.</li>
            <li>Logic settings section: dependency question and matching answer.</li>
            <li>Live preview panel: respondent-facing survey with conditional visibility.</li>
          </ul>
        </div> */}
        <div className="doc-box">
          <h3>Question schema design</h3>
          <pre>{JSON.stringify(schemaExample, null, 2)}</pre>
        </div>
        <div className="doc-box">
          <h3>User interaction flow</h3>
          <ul>
            <li>Add question creates a schema object in the selected page.</li>
            <li>Editing properties updates React state and preview immediately.</li>
            <li>Logic rules read preview answers and hide/show dependent items.</li>
            <li>AI generation parses JSON and replaces the builder structure.</li>
            <li>Draft save writes the survey JSON to localStorage.</li>
          </ul>
        </div>
      </div>
    // </div>
  )
}
