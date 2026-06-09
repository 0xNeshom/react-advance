import TopicLayout from '../../components/TopicLayout'
import BadExample from './BadExample'
import GoodExample from './GoodExample'

export default function UseStateTopic() {
  return (
    <TopicLayout
      number="01"
      title="useState — Avoid Derived State"
      description="Only store values in state that cannot be computed from existing state or props. Storing derived values creates a second source of truth that must be kept in sync manually — a common source of bugs."
      badExplanation="fullName is stored as a third useState. Every onChange must manually rebuild it. If you forget one handler or the logic diverges, the display breaks silently."
      goodExplanation="fullName is a plain variable computed during render. There is only one source of truth. The code is shorter, always correct, and needs no sync logic."
      badExample={<BadExample />}
      goodExample={<GoodExample />}
    />
  )
}
