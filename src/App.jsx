import { useSurvey } from './hooks/useSurvey'
import AppHeader from './components/AppHeader'
import Sidebar from './components/Sidebar'
import QuestionPanel from './components/QuestionPanel'
import LivePreviewPanel from './components/LivePreviewPanel'
import AiGenerator from './components/AiGenerator'
import { questionTypes, starterSurvey } from './data/surveyConfig'

function App() {
  const {
    survey,
    selectedQuestion,
    previewAnswers,
    saveMessage,
    selectedPage,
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
    setSelected,
    replaceSurvey,
  } = useSurvey(starterSurvey)

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-6 text-slate-950">
      <section className="mx-auto max-w-7xl">
        <AppHeader 
          status={survey.status} 
          onSaveDraft={saveDraft} 
          onTogglePublish={togglePublish} 
        />

        <AiGenerator onSurveyGenerated={replaceSurvey} />

        <div className="grid gap-4 xl:grid-cols-[280px_minmax(0,1fr)_380px]">
          <Sidebar 
            survey={survey}
            selectedQuestion={selectedQuestion}
            onUpdateSurveyField={updateSurveyField}
            onUpdateSettings={updateSettings}
            onUpdatePageTitle={updatePageTitle}
            onSelectQuestion={setSelected}
            onAddPage={addPage}
          />

          <QuestionPanel
            selectedPage={selectedPage}
            selectedQuestion={selectedQuestion}
            questionTypes={questionTypes}
            allQuestions={allQuestions}
            onAddQuestion={addQuestion}
            onMoveQuestion={moveQuestion}
            onDuplicateQuestion={duplicateQuestion}
            onDeleteQuestion={deleteQuestion}
            onUpdateQuestion={updateQuestion}
          />

          <LivePreviewPanel
            visiblePages={visiblePreviewPages}
            answers={previewAnswers}
            onAnswerChange={updatePreviewAnswer}
            questionCount={questionCount}
            saveMessage={saveMessage}
            surveySettings={survey.settings}
          />
        </div>
      </section>
    </main>
  )
}

export default App


