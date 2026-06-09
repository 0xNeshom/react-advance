import { useState } from 'react'
import './App.css'
import UseStateTopic from './topics/01-use-state'

const topics = [
  { number: '01', label: 'useState', component: <UseStateTopic /> },
  // Add new topics here as you study them:
  // { number: '02', label: 'useEffect', component: <UseEffectTopic /> },
]

export default function App() {
  const [active, setActive] = useState(0)

  return (
    <>
      <nav className="sidebar">
        <div className="sidebar-title">React Topics</div>
        {topics.map((t, i) => (
          <button
            key={t.number}
            className={`topic-btn ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="topic-number">{t.number}</span>
            {t.label}
          </button>
        ))}
      </nav>

      <main className="main">
        {topics[active]?.component ?? (
          <div className="welcome">
            <h1>React Study Lab</h1>
            <p>Select a topic from the sidebar to see bad vs good examples.</p>
          </div>
        )}
      </main>
    </>
  )
}
