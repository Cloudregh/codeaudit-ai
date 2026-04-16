const SEV_CLASS = {
  high:   'sev-high',
  medium: 'sev-medium',
  low:    'sev-low',
}

export default function SecurityFlags({ flags }) {
  if (!flags || flags.length === 0) {
    return (
      <div className="card">
        <div className="card-title">Security flags</div>
        <p className="body-text muted">No security issues detected.</p>
      </div>
    )
  }

  // Sort: high → medium → low
  const ORDER = { high: 0, medium: 1, low: 2 }
  const sorted = [...flags].sort((a, b) => ORDER[a.severity] - ORDER[b.severity])

  return (
    <div className="card">
      <div className="card-title">Security flags</div>
      <div className="flag-list">
        {sorted.map((flag, i) => (
          <div key={i} className="flag-item">
            <div className={`sev-badge ${SEV_CLASS[flag.severity]}`}>
              {flag.severity.toUpperCase()}
            </div>
            <div>
              <div className="flag-text">{flag.issue}</div>
              {flag.file && <div className="flag-file">→ {flag.file}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
