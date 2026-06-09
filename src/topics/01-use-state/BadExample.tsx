import { useState } from 'react'

// BAD: fullName is derived from firstName + lastName but stored as separate state.
// When firstName or lastName changes, fullName must be manually synced,
// which is easy to forget and causes bugs.
export default function BadExample() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [fullName, setFullName] = useState('')

  function handleFirstName(e: React.ChangeEvent<HTMLInputElement>) {
    setFirstName(e.target.value)
    setFullName(`${e.target.value} ${lastName}`)
  }

  function handleLastName(e: React.ChangeEvent<HTMLInputElement>) {
    setLastName(e.target.value)
    setFullName(`${firstName} ${e.target.value}`)
  }

  return (
    <div className="demo-form">
      <div>
        <div className="demo-label">First name</div>
        <input
          className="demo-input"
          value={firstName}
          onChange={handleFirstName}
          placeholder="John"
        />
      </div>
      <div>
        <div className="demo-label">Last name</div>
        <input
          className="demo-input"
          value={lastName}
          onChange={handleLastName}
          placeholder="Doe"
        />
      </div>
      <div>
        <div className="demo-label">Full name (synced manually)</div>
        <div className="demo-output">{fullName || '—'}</div>
      </div>
    </div>
  )
}
