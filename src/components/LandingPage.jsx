import { useState } from 'react'
import InteractiveGridPattern from './InteractiveGridPattern'

const EXAMPLES = [
  'https://github.com/vercel/next.js',
  'https://github.com/facebook/react',
  'https://github.com/torvalds/linux',
]

export default function LandingPage({ onAnalyze, error }) {
  const [url, setUrl] = useState('')

  const validate = (value) => /github\.com\/[^/]+\/[^/]+/.test(value.trim())

  const handleSubmit = () => {
    if (!url.trim()) return
    if (!validate(url)) return
    onAnalyze(url.trim())
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="landing">
      {/* Grid background */}
      <InteractiveGridPattern gridSize={30} maskSize={400} strokeOpacity={0.03} />
      <div className="glow-orb" />

      <h1>
        Instant <span>code audits</span>
        <br />
        for any GitHub repo
      </h1>

      <p className="subtitle">
        Paste a public GitHub URL. Get a structured quality report — architecture,
        security flags, score, and a generated README — in under 30 seconds.
      </p>

      <div className="input-row">
        <input
          className="url-input"
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="https://github.com/owner/repo"
        />
        <button className="btn-analyze" onClick={handleSubmit}>
          → ANALYZE
        </button>
      </div>

      {error && <div className="error-bar">{error}</div>}

      <p className="examples-label">TRY AN EXAMPLE REPO</p>
      <div className="example-btns">
        {EXAMPLES.map((ex) => (
          <button key={ex} className="btn-example" onClick={() => setUrl(ex)}>
            {ex.replace('https://github.com/', '')}
          </button>
        ))}
      </div>

      <div className="stats-row">
        <div className="stat">
          <div className="stat-n">30s</div>
          <div className="stat-l">TIME TO REPORT</div>
        </div>
        <div className="stat">
          <div className="stat-n">0</div>
          <div className="stat-l">SETUP REQUIRED</div>
        </div>
        <div className="stat">
          <div className="stat-n">10</div>
          <div className="stat-l">ANALYSIS SECTIONS</div>
        </div>
      </div>
    </div>
  )
}
