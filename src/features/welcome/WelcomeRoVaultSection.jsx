import { useState, useRef } from "react"
import { useInView, useReducedMotion } from "motion/react"
import { KuriCanvas } from "../../components/mascot"
import { KURI_TIPS } from "../../constants/vaultyTips"
import { WelcomeWisdomSection } from "./WelcomeWisdomSection"

const actions = [
  ["wave", "Wave", "Hi, I’m Kuri! Try a mood or ask me for a budgeting tip."],
  ["celebrate", "Celebrate", "Saved a little this week? That’s worth celebrating!"],
  ["thinking", "Think", "What’s one purchase you’re still glad you made last month?"],
  ["dial_buff", "Lock", "Click! I’m keeping watch over your savings goal."],
]

export function WelcomeRoVaultSection({ onInteract, demo }) {
  const [action, setAction] = useState(null)
  const [tip, setTip] = useState(null)
  const stage = useRef(null)
  const visible = useInView(stage)
  const reduce = useReducedMotion()

  function nextTip() {
    const choices = KURI_TIPS.filter(item => item !== tip)
    setTip(choices[Math.floor(Math.random() * choices.length)])
    onInteract()
  }

  return (
    <section id="ro-vault" className="welcome-companion">
      <div className="welcome-wrap welcome-split welcome-section">
        <div ref={stage} className="welcome-character">
          <KuriCanvas size={215} mood={tip?.mood ?? action?.[0] ?? demo.mood} animated={visible && !reduce} />
          <div className="welcome-chips">
            <button aria-pressed={!tip && !action} onClick={() => { setTip(null); setAction(null); onInteract() }}>My week</button>
            {actions.map(item => (
              <button key={item[0]} aria-pressed={!tip && action === item}
                onClick={() => { setAction(item); setTip(null); onInteract() }}>{item[1]}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="welcome-kicker">Your budgeting companion</p>
          <h2>Meet Kuri the Ro-Vault.</h2>
          <WelcomeWisdomSection message={tip?.message ?? action?.[2] ?? demo.message} onRollWisdom={nextTip} />
        </div>
      </div>
    </section>
  )
}
