import { useState } from 'react'

export default function ReadmePreview({ markdown }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (!markdown) return
    navigator.clipboard.writeText(markdown).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="card">
      <div className="readme-header">
        <div className="card-title" style={{ margin: 0, flex: 1 }}>Generated readme</div>
        <button
          className={`btn-copy ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
        >
          {copied ? '✓ COPIED' : '⎘ COPY'}
        </button>
      </div>
      <pre className="readme-body">{markdown}</pre>
    </div>
  )
}
