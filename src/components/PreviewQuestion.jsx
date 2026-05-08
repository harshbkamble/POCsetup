export default function PreviewQuestion({ question, value, onChange }) {
  const textValue = value || ''
  const hasCharacterLimit = Boolean(question.characterLimit)

  return (
    <div className="rounded-md border border-slate-200 bg-white p-3">
      <label className="text-sm font-semibold">
        {question.title} {question.required && <span className="text-rose-600">*</span>}
      </label>
      {question.type === 'short_text' && (
        <>
          <input
            className="field mt-2"
            maxLength={question.characterLimit || undefined}
            placeholder={question.placeholder}
            value={textValue}
            onChange={(event) => onChange(event.target.value)}
          />
          {hasCharacterLimit && <p className="mt-1 text-xs text-slate-500">{textValue.length}/{question.characterLimit} characters</p>}
        </>
      )}
      {question.type === 'long_text' && (
        <>
          <textarea
            className="field mt-2 min-h-24"
            maxLength={question.characterLimit || undefined}
            placeholder={question.placeholder}
            value={textValue}
            onChange={(event) => onChange(event.target.value)}
          />
          {hasCharacterLimit && <p className="mt-1 text-xs text-slate-500">{textValue.length}/{question.characterLimit} characters</p>}
        </>
      )}
      {question.type === 'rating' && (
        <div className="mt-2 flex gap-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button key={rating} className={`rating ${value === rating ? 'active' : ''}`} onClick={() => onChange(rating)}>{rating}</button>
          ))}
        </div>
      )}
      {question.type === 'yes_no' && (
        <div className="mt-2 grid grid-cols-2 gap-2">
          {['Yes', 'No'].map((option) => <button key={option} className={`choice ${value === option ? 'active' : ''}`} onClick={() => onChange(option)}>{option}</button>)}
        </div>
      )}
      {question.type === 'dropdown' && (
        <select className="field mt-2" value={value || ''} onChange={(event) => onChange(event.target.value)}>
          <option value="">{question.placeholder || 'Select an option'}</option>
          {question.options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      )}
      {question.type === 'multiple_choice' && (
        <div className="mt-2 space-y-2">
          {question.options.map((option) => <button key={option} className={`choice ${value === option ? 'active' : ''}`} onClick={() => onChange(option)}>{option}</button>)}
        </div>
      )}
      {question.type === 'checkbox' && (
        <div className="mt-2 space-y-2">
          {question.options.map((option) => {
            const selectedValues = Array.isArray(value) ? value : []
            return (
              <label key={option} className="choice flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedValues.includes(option)}
                  onChange={(event) => onChange(event.target.checked ? [...selectedValues, option] : selectedValues.filter((item) => item !== option))}
                />
                {option}
              </label>
            )
          })}
        </div>
      )}
    </div>
  )
}
