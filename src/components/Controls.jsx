const FIELDS = [
  { key: 'audience', label: 'Audience' },
  { key: 'productType', label: 'Product type' },
  { key: 'businessGoal', label: 'Business goal' },
  { key: 'tone', label: 'Tone' },
]

export default function Controls({
  values,
  options,
  onChange,
  onGenerate,
  onReset,
}) {
  return (
    <section className="controls" aria-labelledby="controls-heading">
      <h2 id="controls-heading" className="controls__heading">
        Inputs
      </h2>
      <p className="controls__hint">
        All fields use local data—no API calls. Adjust and regenerate anytime.
      </p>

      <div className="controls__grid">
        {FIELDS.map(({ key, label }) => (
          <label key={key} className="controls__field">
            <span className="controls__label">{label}</span>
            <select
              className="controls__select"
              value={values[key]}
              onChange={(e) => onChange(key, e.target.value)}
            >
              {options[key].map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <div className="controls__actions">
        <button
          type="button"
          className="controls__generate"
          onClick={onGenerate}
        >
          Generate story
        </button>

        <button
          type="button"
          className="controls__reset"
          onClick={onReset}
        >
          Reset
        </button>
      </div>

      <div className="supported-note">
        <strong>Sample scenarios supported</strong>
        <ul>
          <li>Startup founder + AI assistant + Increase conversions + Executive</li>
          <li>Marketing leader + Analytics platform + Drive awareness + Bold</li>
          <li>Sales leader + Collaboration tool + Shorten sales cycle + Executive</li>
        </ul>
      </div>
    </section>
  )
}