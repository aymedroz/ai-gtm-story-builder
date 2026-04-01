import ResultCard from './ResultCard.jsx'

const SECTIONS = [
  { key: 'positioning', title: 'Positioning' },
  { key: 'heroCopy', title: 'Hero copy' },
  { key: 'valueProps', title: 'Value props' },
  { key: 'objections', title: 'Objections and rebuttals' },
  { key: 'demoTalkTrack', title: 'Demo talk track' },
  { key: 'followUpEmail', title: 'Follow-up email' },
  { key: 'socialPost', title: 'Social post' },
]

function getCopyText(key, data) {
  switch (key) {
    case 'positioning':
      return data
    case 'heroCopy':
      return `${data.headline}\n\n${data.subhead}`
    case 'valueProps':
      return data.map((item) => `${item.title}: ${item.text}`).join('\n')
    case 'objections':
      return data
        .map(
          (row) => `Objection: ${row.objection}\nRebuttal: ${row.rebuttal}`
        )
        .join('\n\n')
    case 'demoTalkTrack':
      return data.join('\n')
    case 'followUpEmail':
      return `Subject: ${data.subject}\n\n${data.body}`
    case 'socialPost':
      return data
    default:
      return ''
  }
}

function renderSection(key, data) {
  switch (key) {
    case 'positioning':
      return <p className="result-card__prose">{data}</p>
    case 'heroCopy':
      return (
        <>
          <p className="result-card__headline">{data.headline}</p>
          <p className="result-card__prose">{data.subhead}</p>
        </>
      )
    case 'valueProps':
      return (
        <ul className="result-card__list">
          {data.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      )
    case 'objections':
      return (
        <dl className="result-card__dl">
          {data.map((row, i) => (
            <div key={i} className="result-card__pair">
              <dt>{row.objection}</dt>
              <dd>{row.rebuttal}</dd>
            </div>
          ))}
        </dl>
      )
    case 'demoTalkTrack':
      return (
        <ol className="result-card__ol">
          {data.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      )
    case 'followUpEmail':
      return (
        <>
          <p className="result-card__meta">
            <span className="result-card__meta-label">Subject</span>
            {data.subject}
          </p>
          <pre className="result-card__email">{data.body}</pre>
        </>
      )
    case 'socialPost':
      return <p className="result-card__prose result-card__prose--social">{data}</p>
    default:
      return null
  }
}

export default function Results({ bundle, isLoading }) {
  if (isLoading) {
    return (
      <section className="results" aria-label="Loading story">
        <div className="results__header">
          <h2 className="results__heading">Generating your GTM story...</h2>
          <p className="results__sub">
            Building reusable blocks for decks, emails, demos, and social.
          </p>
        </div>

        <div className="results__grid">
          <div className="shimmer-card" />
          <div className="shimmer-card" />
          <div className="shimmer-card" />
          <div className="shimmer-card" />
          <div className="shimmer-card" />
          <div className="shimmer-card" />
        </div>
      </section>
    )
  }

  if (!bundle) {
    return (
      <section className="results results--empty" aria-label="Results">
        <p className="results__placeholder">
          Your generated story will appear here. Choose inputs above and click{' '}
          <strong>Generate story</strong>.
        </p>
      </section>
    )
  }

  return (
    <section className="results" aria-label="Generated story">
      <div className="results__header">
        <h2 className="results__heading">Your GTM story</h2>
        <p className="results__sub">
          Seven blocks you can reuse in decks, emails, demos, and social.
        </p>
      </div>
      <div className="results__grid">
        {SECTIONS.map(({ key, title }) => (
          <ResultCard
            key={key}
            title={title}
            copyText={getCopyText(key, bundle[key])}
          >
            {renderSection(key, bundle[key])}
          </ResultCard>
        ))}
      </div>
    </section>
  )
}