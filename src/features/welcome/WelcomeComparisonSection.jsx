import { useState } from "react"
import { Wallet, ChartColumn, Banknote } from "lucide-react"
import { pesos } from "./useWelcomeDemo"

export function WelcomeComparisonSection({ demo }) {
  const [manual, setManual] = useState(false)
  const { entries, balance } = demo
  const last = entries[0] ?? { name: "Lunch", wallet: "GCash", amount: -150 }
  return (
    <section id="comparison" className="welcome-wrap welcome-section welcome-compare">
      <p className="welcome-kicker">Why Kuri</p>
      <h2>One entry updates the whole picture.</h2>
      <div className="welcome-switch">
        <button aria-pressed={manual} onClick={() => setManual(true)}>By hand</button>
        <button aria-pressed={!manual} onClick={() => setManual(false)}>With Kuri</button>
      </div>
      <div className="welcome-receipt">
        <div className="welcome-line">Previous balance<b>{pesos(balance - last.amount)}</b></div>
        <div className="welcome-line">{last.name}<b>{pesos(last.amount)}</b></div>
        <div className="connected" key={String(manual)}>
          {[[Wallet, last.wallet, demo.wallets[last.wallet]], [Banknote, "Total balance", balance],
            [ChartColumn, last.amount < 0 ? "Expenses" : "Income", last.amount < 0 ? demo.expenses : demo.income]]
            .map(([Icon, label, amount], i) => (
              <div key={label}><Icon aria-hidden="true" /><span>{label}</span>
                <b>{manual ? ["Update wallet", "Recalculate", "Update report"][i] : pesos(amount)}</b>
              </div>
            ))}
        </div>
        <p>{manual ? "Track each change separately." : "Your wallet, balance, and monthly report update together."}</p>
      </div>
    </section>
  )
}
