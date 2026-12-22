import { Wallet, ChartNoAxesCombined, Target } from "lucide-react"

const benefits = [
  [Wallet, "All your wallets", "See cash, bank accounts, GCash, and Maya in one balance."],
  [ChartNoAxesCombined, "Smarter spending", "See how today’s purchases change what’s left for the week."],
  [Target, "Better habits", "Set a limit, check upcoming bills, and plan what to save."],
]

export function WelcomePhilosophySection() {
  return (
    <section id="features" className="welcome-wrap welcome-principles welcome-section">
      <h2>Smart, <em>not kuripot.</em></h2>
      <p>Keep the things you love in your budget. Know when you can afford them.</p>
      <div className="benefits">
        {benefits.map(([Icon, title, detail]) => (
          <div key={title}>
            <Icon aria-hidden="true" size={28} />
            <h3>{title}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
