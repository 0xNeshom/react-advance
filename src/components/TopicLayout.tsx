import type { ReactNode } from 'react'
import './TopicLayout.css'

interface Props {
  number: string
  title: string
  description: string
  badTitle?: string
  goodTitle?: string
  badExample: ReactNode
  goodExample: ReactNode
  badExplanation?: string
  goodExplanation?: string
}

export default function TopicLayout({
  number,
  title,
  description,
  badTitle = 'Bad Implementation',
  goodTitle = 'Good Implementation',
  badExample,
  goodExample,
  badExplanation,
  goodExplanation,
}: Props) {
  return (
    <div className="topic">
      <header className="topic-header">
        <span className="topic-tag">{number}</span>
        <h1 className="topic-title">{title}</h1>
        <p className="topic-desc">{description}</p>
      </header>

      <div className="examples-grid">
        <div className="example-col bad">
          <div className="example-label bad-label">
            <span className="label-dot" />
            {badTitle}
          </div>
          {badExplanation && (
            <p className="example-explanation">{badExplanation}</p>
          )}
          <div className="example-demo">{badExample}</div>
        </div>

        <div className="example-col good">
          <div className="example-label good-label">
            <span className="label-dot" />
            {goodTitle}
          </div>
          {goodExplanation && (
            <p className="example-explanation">{goodExplanation}</p>
          )}
          <div className="example-demo">{goodExample}</div>
        </div>
      </div>
    </div>
  )
}
