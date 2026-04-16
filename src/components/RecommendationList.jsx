const PRI_CLASS = {
  high:   'pri-high',
  medium: 'pri-medium',
  low:    'pri-low',
}

export default function RecommendationList({ recommendations }) {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="card">
        <div className="card-title">Recommendations</div>
        <p className="body-text muted">No recommendations at this time.</p>
      </div>
    )
  }

  // Sort: high → medium → low
  const ORDER = { high: 0, medium: 1, low: 2 }
  const sorted = [...recommendations].sort((a, b) => ORDER[a.priority] - ORDER[b.priority])

  return (
    <div className="card">
      <div className="card-title">Recommendations</div>
      <div className="rec-list">
        {sorted.map((rec, i) => (
          <div key={i} className="rec-item">
            <div className={`pri-badge ${PRI_CLASS[rec.priority]}`}>
              {rec.priority.toUpperCase()}
            </div>
            <div className="flag-text">{rec.action}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
