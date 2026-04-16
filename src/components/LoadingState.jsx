import { useState, useEffect } from 'react'

const STEPS = [
  'Fetching repository',
  'Reading source files',
  'Analyzing architecture',
  'Scanning for vulnerabilities',
  'Generating report',
]

export default function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const timings = [800, 1400, 2200, 3200, 4400]
    const timers = STEPS.map((_, i) =>
      setTimeout(() => setCurrentStep(i), timings[i])
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="loading-screen">
      <div className="loading-brand">
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--green)', marginBottom: 4 }}>
          CodeAudit AI
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted)', letterSpacing: '0.1em' }}>
          ANALYZING REPOSITORY
        </div>
      </div>

      <div className="spinner-ring" />

      <div className="loading-msg">{STEPS[currentStep]}...</div>

      <div className="loading-steps">
        {STEPS.map((step, i) => (
          <div
            key={step}
            className={`step-item ${i < currentStep ? 'done' : i === currentStep ? 'active' : ''}`}
          >
            <div className="step-dot" />
            {step}
          </div>
        ))}
      </div>
    </div>
  )
}
