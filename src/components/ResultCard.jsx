import { useState } from 'react'

export default function ResultCard({ title, children, copyText }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!copyText) return

    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 1200)
    } catch (error) {
      console.error('Copy failed:', error)
    }
  }

  return (
    <article className="result-card">
      <div className="result-card__header">
        <h3 className="result-card__title">{title}</h3>
        {copyText && (
          <button
            type="button"
            className="result-card__copy"
            onClick={handleCopy}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}
      </div>
      <div className="result-card__body">{children}</div>
    </article>
  )
}