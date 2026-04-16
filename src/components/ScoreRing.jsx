import { useEffect, useRef } from 'react'

const CIRCUMFERENCE = 2 * Math.PI * 46 // r=46

function getColor(score) {
  if (score >= 8) return '#00e5a0'
  if (score >= 5) return '#ffb236'
  return '#ff5757'
}

function getLabel(score) {
  if (score >= 8) return 'Excellent'
  if (score >= 5) return 'Good'
  if (score >= 3) return 'Fair'
  return 'Poor'
}

export default function ScoreRing({ score, language }) {
  const ringRef = useRef(null)
  const color = getColor(score)
  const offset = CIRCUMFERENCE * (1 - score / 10)

  useEffect(() => {
    if (ringRef.current) {
      // Trigger animation after mount
      setTimeout(() => {
        ringRef.current.style.strokeDashoffset = offset
      }, 150)
    }
  }, [offset])

  return (
    <div className="score-card">
      <div className="ring-wrap">
        <svg
          className="ring-svg"
          width="110"
          height="110"
          viewBox="0 0 110 110"
          style={{ transform: 'rotate(-90deg)' }}
        >
          <circle
            className="ring-bg"
            cx="55" cy="55" r="46"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="8"
          />
          <circle
            ref={ringRef}
            className="ring-fill"
            cx="55" cy="55" r="46"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)' }}
          />
        </svg>
        <div className="ring-center">
          <div className="ring-score" style={{ color }}>{score.toFixed(1)}</div>
          <div className="ring-max">/10</div>
        </div>
      </div>
      <div className="score-label">QUALITY SCORE</div>
      <div className="score-verdict" style={{ color }}>{getLabel(score)}</div>
      {language && <div className="score-lang">{language}</div>}
    </div>
  )
}
