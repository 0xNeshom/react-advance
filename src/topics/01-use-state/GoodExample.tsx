import { useState } from 'react'

// GOOD: fullName is computed directly during render — no extra state, no sync bugs.
// Only source-of-truth values (firstName, lastName) are stored in state.
export default function GoodExample() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  const fullName = `${firstName} ${lastName}`.trim()

  return (
    <div className="demo-form">
      <div>
        <div className="demo-label">First name</div>
        <input
          className="demo-input"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="John"
        />
      </div>
      <div>
        <div className="demo-label">Last name</div>
        <input
          className="demo-input"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          placeholder="Doe"
        />
      </div>
      <div>
        <div className="demo-label">Full name (derived during render)</div>
        <div className="demo-output">{fullName || '—'}</div>
      </div>
    </div>
  )
}
