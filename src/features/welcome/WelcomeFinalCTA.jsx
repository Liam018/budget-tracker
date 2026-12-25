import { ArrowRight, Download, Plus, ShieldCheck } from "lucide-react"
import { Link } from "react-router-dom"

export function WelcomeFinalCTA({ install }) {
  return (
    <>
    <section className="welcome-wrap welcome-section welcome-split questions">
      <div>
        <p className="welcome-kicker"><ShieldCheck size={19} /> Demo privacy</p>
        <h2>Try it on sample data.</h2>
        <p className="welcome-copy">Your demo entries stay in this page’s memory. Kuri doesn’t need your bank login or real account balances to show you how it works.</p>
      </div>
      <div>
        {[
          ["Is Kuri free?", "Yes. You can create a free account without a credit card."],
          ["Do I need an account?", "Explore the demo without signing in. Register with your email to start tracking your own money."],
          ["Which wallets can I try?", "The demo includes cash, GCash, Maya, and a bank account. All balances are examples."],
          ["How do I clear the demo?", "Choose Reset demo or reload the page. Your demo purchases are separate from your account."],
        ].map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus size={18} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
    <section className="welcome-cta welcome-wrap">
      <h2>Every peso has a purpose.</h2>
      <p>Start discovering where yours goes with Kuri.</p>
      <div className="welcome-buttons">
        <Link className="btn-primary welcome-primary" to="/register">Get started free <ArrowRight size={18} /></Link>
        <Link className="welcome-secondary" to="/login">Sign in</Link>
      </div>
      {install.available && <button className="demo-link" onClick={() => install.setOpen(true)}>
        <Download size={16} /> Install Kuri
      </button>}
    </section>
    </>
  )
}
