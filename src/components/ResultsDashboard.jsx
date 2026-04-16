import ScoreRing from './ScoreRing'
import SecurityFlags from './SecurityFlags'
import RecommendationList from './RecommendationList'
import ReadmePreview from './ReadmePreview'

export default function ResultsDashboard({ report, onBack }) {
  const analyzedAt = report.analyzed_at
    ? new Date(report.analyzed_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : 'just now'

  return (
    <div className="results-container">

      {/* Header */}
      <div className="results-header">
        <div className="repo-label">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M2 2.5A2.5 2.5 0 014.5 0h7A2.5 2.5 0 0114 2.5v11a2.5 2.5 0 01-2.5 2.5h-7A2.5 2.5 0 012 13.5v-11zm2.5-1a1 1 0 00-1 1v11a1 1 0 001 1h7a1 1 0 001-1v-11a1 1 0 00-1-1h-7z"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M5 4.5a.5.5 0 01.5-.5h5a.5.5 0 010 1h-5a.5.5 0 01-.5-.5zm0 3a.5.5 0 01.5-.5h5a.5.5 0 010 1h-5a.5.5 0 01-.5-.5zm0 3a.5.5 0 01.5-.5h3a.5.5 0 010 1h-3a.5.5 0 01-.5-.5z"/>
          </svg>
          <span className="repo-name">{report.repo_name}</span>
        </div>
        <button className="btn-back" onClick={onBack}>← BACK</button>
      </div>

      {/* Meta chips */}
      <div className="meta-row">
        <div className="meta-chip">Files analyzed: <span>{report.files_analyzed}</span></div>
        <div className="meta-chip">Language: <span>{report.language}</span></div>
        <div className="meta-chip">Analyzed: <span>{analyzedAt}</span></div>
      </div>

      {/* Score + Overview */}
      <div className="top-grid section-gap">
        <ScoreRing score={report.quality_score} language={report.language} />
        <div className="card">
          <div className="card-title">Project overview</div>
          <p className="body-text">{report.overview}</p>
        </div>
      </div>

      {/* Architecture */}
      <div className="card section-gap">
        <div className="card-title">Architecture analysis</div>
        <p className="body-text">{report.architecture_summary}</p>
      </div>

      {/* Strengths + Security */}
      <div className="two-col section-gap">
        <div className="card">
          <div className="card-title">Strengths</div>
          <div className="strengths-list">
            {report.strengths.map((s, i) => (
              <div key={i} className="strength-item">
                <span className="check-icon">✓</span>
                {s}
              </div>
            ))}
          </div>
        </div>
        <SecurityFlags flags={report.security_flags} />
      </div>

      {/* Recommendations */}
      <div className="section-gap">
        <RecommendationList recommendations={report.recommendations} />
      </div>

      {/* README */}
      <ReadmePreview markdown={report.generated_readme} />

    </div>
  )
}
