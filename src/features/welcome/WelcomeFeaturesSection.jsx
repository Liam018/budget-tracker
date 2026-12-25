import { useEffect, useRef, useState } from "react"
import { PlusCircle, Wallet, ChartPie, ChartColumn, CalendarDays, Target, ArrowRight, RotateCcw, Moon, Sun, Banknote, Landmark } from "lucide-react"
import { bill, coffee, pesos } from "./useWelcomeDemo"

const tools = [
  ["Quick add", PlusCircle], ["Accounts", Wallet], ["Budget", ChartPie],
  ["Cash flow", ChartColumn], ["Bills", CalendarDays], ["Savings", Target],
]
const rates = { PHP: 1, USD: 1 / 58.5, EUR: 0.92 / 58.5, GBP: 0.79 / 58.5, JPY: 154 / 58.5 }
const examples = [
  coffee,
  { name: "Jeepney", amount: -45, wallet: "Cash" },
  { name: "Groceries", amount: -850, wallet: "Maya" },
  { name: "Payout", amount: 2500, wallet: "Bank" },
]

function QuickAdd({ demo, select }) {
  const { balance, wallets, entries, add, undo } = demo
  const recent = [...entries, { name: "Lunch", wallet: "GCash", amount: -150 },
    { name: "Salary", wallet: "Bank", amount: 35000 }]
  return (
    <>
      <p>Total balance</p>
      <strong>{pesos(balance)}</strong>
      <div className="welcome-chips quick-entries">
        {examples.map(item => (
          <button key={item.name} disabled={wallets[item.wallet] + item.amount < 0}
            onClick={() => add(item)}><span>{item.name}</span><b>{item.amount > 0 && "+"}{pesos(item.amount)}</b></button>
        ))}
      </div>
      {entries.length > 0 && <div className="demo-next">
        <span>{entries[0].name} recorded</span>
        <button className="demo-link" onClick={() => select(entries[0].amount > 0 ? "Savings" : "Budget")}>
          {entries[0].amount > 0 ? "Plan savings" : "See budget"} <ArrowRight size={15} />
        </button>
      </div>}
      <h3>Recent activity</h3>
      {recent.slice(0, 3).map(({ name, wallet, amount }, i) => (
        <div className="welcome-line" key={recent.length - i}>
          <span>{name} · {wallet}</span><b className={amount < 0 ? "debit" : "credit"}>{amount > 0 && "+"}{pesos(amount)}</b>
        </div>
      ))}
      {entries.length > 0 && <button className="demo-link" onClick={undo}>Undo last entry</button>}
    </>
  )
}

function Accounts({ demo, currency, select }) {
  const format = new Intl.NumberFormat("en-PH", { style: "currency", currency })
  const display = amount => format.format(amount * rates[currency])
  return (
    <>
      <p>Combined balance</p>
      <strong>{display(demo.balance)}</strong>
      <div className="welcome-chips">
        {Object.keys(rates).map(code => (
          <button key={code} aria-pressed={currency === code} onClick={() => select(code)}>{code}</button>
        ))}
      </div>
      {Object.entries(demo.wallets).map(([name, amount]) => (
        <div className="welcome-line wallet-row" key={name}>
            {name === "Cash" ? <Banknote /> : name === "Bank" ? <Landmark /> :
              <img alt="" width="30" height="30" src={"/logos/" + name.toLowerCase() + ".png"} />}
            {name}<b>{display(amount)}</b></div>
      ))}
      <small>Illustrative exchange rates</small>
    </>
  )
}

function Progress({ fraction, children }) {
  return <div className="goal-ring" style={{ "--progress": Math.min(1, fraction) * 360 + "deg" }}>
    <span>{children}</span>
  </div>
}

function Savings({ demo }) {
  const saved = 7500 + demo.contribution
  return <>
    <p>Weekend trip · ₱10,000 goal</p>
    <Progress fraction={saved / 10000}>{pesos(saved)}</Progress>
    <label htmlFor="goal">Planned contribution · {pesos(demo.contribution)}</label>
    <input id="goal" type="range" min="0" max="2500" step="50" value={demo.contribution}
      aria-valuetext={pesos(demo.contribution)} onChange={e => demo.setContribution(Number(e.target.value))} />
    <b>{saved === 10000 ? "Goal reached!" : pesos(10000 - saved) + " to go"}</b>
    <p>Planning only. Your sample balance stays the same.</p>
  </>
}

function Budget({ demo }) {
  const { limit, setLimit, spent, remaining } = demo
  return (
    <>
      <label htmlFor="weekly-limit">Weekly spending limit</label>
      <Progress fraction={spent / limit}>{pesos(limit)}</Progress>
      <input id="weekly-limit" type="range" min="500" max="5000" step="50" value={limit}
        aria-valuetext={pesos(limit)} onChange={e => setLimit(Number(e.target.value))} />
      <div className="welcome-row"><b>{pesos(spent)} spent</b><b>{Math.round(spent / limit * 100)}%</b></div>
      <p className={remaining < 0 ? "debit" : "credit"}>{pesos(Math.abs(remaining))} {remaining < 0 ? "over budget" : "left this week"}</p>
    </>
  )
}

function CashFlow({ demo }) {
  const { income, expenses, balance } = demo
  const [percent, setPercent] = useState(false)
  return (
    <>
      <p>Net cash flow this month</p>
      <strong>{pesos(balance)}</strong>
      {[["Income", income], ["Expenses", expenses]].map(([label, amount]) => (
        <div className="flow" key={label}>
          <div className="welcome-row">{label}<b>{percent ? Math.round(amount / income * 100) + "%" : pesos(amount)}</b></div>
          <div className="flow-track"><div style={{width: amount / Math.max(income, expenses) * 100 + "%"}} /></div>
        </div>
      ))}
      <button className="demo-link" onClick={() => setPercent(!percent)}>{percent ? "Show pesos" : "Show % of income"}</button>
      <p>Savings rate · {Math.round(balance / income * 100)}%</p>
    </>
  )
}

function Bills({ demo }) {
  const paid = demo.entries.includes(bill)
  return (
    <>
      <p>Mobile plan · GCash</p>
      <strong>₱350 per month</strong>
      <div className="welcome-line timeline" data-paid={paid}>This month<b>{paid ? "Paid" : "Due tomorrow"}</b></div>
      <div className="welcome-line timeline">Next payment<b>In one month</b></div>
      <p className="bill-balance">GCash balance · {pesos(demo.wallets.GCash)}</p>
      <button className="btn-primary welcome-primary" disabled={paid} onClick={() => demo.add(bill)}>
        {paid ? "Payment recorded" : "Pay ₱350 in demo"}
      </button>
    </>
  )
}

export function WelcomeFeaturesSection({ demo, onInteract, tab, setTab }) {
  const [currency, setCurrency] = useState("PHP")
  const toolsRef = useRef(null)
  useEffect(() => {
    const strip = toolsRef.current
    const selected = strip.querySelector('[aria-pressed="true"]')
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollLeft += selected.getBoundingClientRect().left - strip.getBoundingClientRect().left - 12
    }
  }, [tab])
  const [dark, setDark] = useState(false)
  function select(label) {
    setTab(label)
    onInteract()
    toolsRef.current.querySelectorAll("button")[tools.findIndex(([name]) => name === label)].focus({ preventScroll: true })
  }
  return (
    <section id="demo" className="welcome-wrap welcome-split welcome-section">
      <div>
        <p className="welcome-kicker">Live demo</p>
        <h2>Follow your pesos.</h2>
        <p className="welcome-copy">Try a purchase, then check your wallet and weekly budget. No sign-in needed. Nothing is saved.</p>
        <div ref={toolsRef} className="welcome-tools" role="group" aria-label="Demo views">
          {tools.map(([label, Icon]) => (
            <button key={label} aria-pressed={tab === label} aria-controls="welcome-demo"
              onClick={() => select(label)}>
              <Icon size={18} />{label}
            </button>
          ))}
        </div>
      </div>
      <div className="welcome-preview" data-night={dark}>
        <div className="welcome-row">
          <small>Sample data</small>
          <button aria-label="Dark preview" aria-pressed={dark} onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="demo-link" onClick={() => { demo.reset(); setCurrency("PHP"); setTab("Quick add") }}>
            <RotateCcw size={15} /> Reset demo
          </button>
        </div>
        <div id="welcome-demo" key={tab} role="group" aria-label={tab}>
          {tab === "Quick add" && <QuickAdd demo={demo} select={select} />}
          {tab === "Accounts" && <Accounts demo={demo} currency={currency} select={setCurrency} />}
          {tab === "Budget" && <Budget demo={demo} />}
          {tab === "Cash flow" && <CashFlow demo={demo} />}
          {tab === "Bills" && <Bills demo={demo} />}
          {tab === "Savings" && <Savings demo={demo} />}
        </div>
      </div>
    </section>
  )
}
