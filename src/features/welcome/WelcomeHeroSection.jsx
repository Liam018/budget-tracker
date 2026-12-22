import { Link } from "react-router-dom"
import { ArrowRight, Coffee, Undo2, TrendingUp, Target, Wallet } from "lucide-react"
import { useEffect } from "react"
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import { PeekingKuri } from "./PeekingKuri"
import { coffee, pesos } from "./useWelcomeDemo"

function Allowance({ remaining }) {
  const reduced = useReducedMotion()
  const amount = useMotionValue(remaining)
  const display = useTransform(amount, value => pesos(Math.abs(Math.round(value))))
  useEffect(() => {
    if (reduced) {
      amount.set(remaining)
      return
    }
    const animation = animate(amount, remaining, {
      duration: .38, ease: "easeOut",
    })
    return () => animation.stop()
  }, [amount, remaining, reduced])
  return (
    <div className="welcome-allowance">
      <span>{remaining < 0 ? "Over budget" : "Left this week"}</span>
      <motion.strong aria-hidden="true">{display}</motion.strong>
      <span className="sr-only">{pesos(Math.abs(remaining))}</span>
    </div>
  )
}

export function WelcomeHeroSection({ onPokeMascot, demo, onBudget }) {
  const { remaining, entries, limit, add, undo, wallets } = demo
  const justBought = entries[0] === coffee
  const available = Math.max(0, remaining / limit)
  return (
    <section id="hero" className="welcome-hero">
      <div className="welcome-wrap welcome-split">
        <div className="welcome-intro">
          <p className="welcome-kicker">Personal finance, made simple.</p>
          <h1>Know your money.<br /><span>Own your choices.</span></h1>
          <p className="welcome-copy">Track spending across cash, cards, and e‑wallets. Kuri shows you what’s left to spend before your next payday.</p>
          <div className="welcome-buttons">
            <Link className="welcome-primary" to="/register">Get started free <ArrowRight size={18} /></Link>
            <a className="welcome-secondary" href="#demo">Try the demo</a>
          </div>
          <p className="welcome-note">Free forever · No credit card required</p>
        </div>
        <div className="welcome-art">
          <div className="vault-dial" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              <circle cx="200" cy="200" r="178" pathLength="100" strokeDasharray=".22 .78" />
              <circle cx="200" cy="200" r="161" pathLength="100" strokeDasharray="75 100" />
              <circle cx="200" cy="200" r="161" pathLength="100" strokeDasharray={75 * available + ' 100'} />
            </svg>
          </div>
          <div className="vault-floats" aria-hidden="true">
            <span><TrendingUp />Salary <b>+₱35,000</b></span>
            <span><Wallet />GCash <b>{pesos(wallets.GCash)}</b></span>
            <span><Target />Trip fund <b>{Math.round((7500 + demo.contribution) / 100)}%</b></span>
            <span key={String(justBought)} className={justBought ? "coffee-drop" : ""}><Coffee />Coffee <b>−₱120</b></span>
          </div>
          <PeekingKuri onPoke={onPokeMascot} pokePulse={justBought} />
          <div className="vault-controls">
            <Allowance remaining={remaining} />
            <button className="welcome-secondary" disabled={!justBought && wallets.Cash < 120}
              onClick={() => justBought ? undo() : add(coffee)}>
              {justBought ? <Undo2 size={17} /> : <Coffee size={17} />}
              {justBought ? "Undo coffee" : "Log ₱120 coffee"}
            </button>
          </div>
          <p className="vault-caption">{justBought ? <a className="demo-link" href="#demo" onClick={onBudget}>See your updated budget →</a> : <>Sample budget · {pesos(limit)} weekly limit</>}</p>
        </div>
      </div>
    </section>
  )
}
