import { useState } from 'react'
import { generateSurvey } from '../services/aiService'

export default function AiGenerator({ onSurveyGenerated }) {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleGenerate() {
    if (!prompt.trim()) return

    setLoading(true)
    setError(null)
    
    try {
      const generatedSurvey = await generateSurvey(prompt)
      onSurveyGenerated(generatedSurvey)
      setPrompt('') // clear after success
    } catch (err) {
      setError(err.message || 'An error occurred during generation.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="panel mb-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="panel-title">AI Survey Generation</h2>
          <p className="mt-1 text-sm text-slate-600">
            Describe the survey you want, and the AI will build it for you.
          </p>
        </div>
        <span className="status-pill published">OpenAI</span>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_auto]">
        <input
          className="field"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Create employee satisfaction survey"
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleGenerate()
          }}
        />
        <button className="btn-primary" onClick={handleGenerate} disabled={loading || !prompt.trim()}>
          {loading ? 'Generating...' : 'Generate survey'}
        </button>
      </div>

      {error && (
        <div className="mt-3 rounded-md border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  )
}
