import { Shuffle } from "lucide-react"

export function WelcomeWisdomSection({ message, onRollWisdom }) {
  return (
    <>
      <blockquote>“{message}”</blockquote>
      <button className="welcome-primary" onClick={onRollWisdom}>
        <Shuffle size={18} aria-hidden="true" /> Get a money tip
      </button>
    </>
  )
}
