import { Link } from "react-router-dom"
import { ArrowRight, Check, CirclePlay, Coffee, Sparkles, Undo2, Wallet } from "lucide-react"
import { PeekingKuri } from "./PeekingKuri"
import { coffee, pesos } from "./useWelcomeDemo"

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const previousDays = [95, 175, 115, 215, 140, 180]
const previousTotal = previousDays.reduce((sum, value) => sum + value, 0)

function WeeklyPreview({ demo, onPokeMascot, onBudget }) {
  const { remaining, entries, limit, add, undo, wallets, spent } = demo
  const justBought = entries[0] === coffee
  const amounts = [...previousDays, spent - previousTotal]
  const peak = Math.max(...amounts)

  return (
    <div className="welcome-art">
      <PeekingKuri onPoke={onPokeMascot} pokePulse={justBought} />
      <div className="week-card">
        <div className="welcome-row">
          <span><Wallet size={18} /> Weekly budget</span>
          <small>Sample data</small>
        </div>
        <strong>{pesos(Math.abs(remaining))}</strong>
        <p>{remaining < 0 ? "Over" : "Left from"} your {pesos(limit)} budget</p>
        <ol className="week-chart" aria-label="Daily spending">
          {days.map((day, i) => (
            <li key={day} title={pesos(amounts[i])}>
              <span style={{ height: 100 * amounts[i] / peak + "%" }} />
              {day}<span className="sr-only"> {pesos(amounts[i])}</span>
            </li>
          ))}
        </ol>
        <div className="week-actions">
          <button disabled={!justBought && wallets.Cash < 120}
            onClick={() => justBought ? undo() : add(coffee)}>
            {justBought ? <Undo2 size={17} /> : <Coffee size={17} />}
            {justBought ? "Undo coffee" : "Log ₱120 coffee"}
          </button>
          <a href="#demo" onClick={onBudget}>View budget <ArrowRight size={16} /></a>
        </div>
      </div>
    </div>
  )
}

export function WelcomeHeroSection(props) {
  return (
    <section id="hero" className="welcome-hero">
      <div className="welcome-wrap welcome-split">
        <div className="welcome-intro">
          <p className="welcome-kicker"><Sparkles size={17} /> Smart, not kuripot.</p>
          <h1>Know your money.<br /><span>Own your choices.</span></h1>
          <p className="welcome-copy">Track cash, bank accounts, and e-wallets in one place. See how much you can spend before payday.</p>
          <div className="welcome-buttons">
            <Link className="btn-primary welcome-primary" to="/register">Get started free <ArrowRight size={18} /></Link>
            <a className="welcome-secondary" href="#demo"><CirclePlay size={19} /> Try the demo</a>
          </div>
          <p className="welcome-note"><Check size={16} /> Free to use <Check size={16} /> No credit card required</p>
        </div>
        <WeeklyPreview {...props} />
      </div>
    </section>
  )
}
