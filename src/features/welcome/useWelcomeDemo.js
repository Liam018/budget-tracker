import { useState } from "react"

export const coffee = { name: "Coffee", amount: -120, wallet: "Cash" }
export const bill = { name: "Mobile plan", amount: -350, wallet: "GCash" }
const formatter = new Intl.NumberFormat("en-PH", {
  style: "currency", currency: "PHP", maximumFractionDigits: 0, minimumFractionDigits: 0,
})
export const pesos = amount => formatter.format(amount)

// Every preview reads the same in-memory example. No account data is accessed.
export function useWelcomeDemo(feedback) {
  const [entries, setEntries] = useState([])
  const [notice, announce] = useState("")
  const [contribution, setContribution] = useState(0)
  const [limit, setLimit] = useState(1500)
  const wallets = { Cash: 4850, GCash: 3000, Maya: 2000, Bank: 15000 }
  let income = 35000
  const earlierExpenses = 9150
  let spent = 1000
  for (const { wallet, amount } of entries) {
    wallets[wallet] += amount
    income += Math.max(0, amount)
    spent -= Math.min(0, amount)
  }
  const latest = entries[0]
  const expenses = earlierExpenses + spent
  const balance = income - expenses
  const remaining = limit - spent

  function add(entry) {
    if (wallets[entry.wallet] + entry.amount < 0) return
    setEntries(previous => [entry, ...previous])
    announce(entry.name + " recorded. Balance " + pesos(balance + entry.amount))
    feedback()
  }

  function undo() {
    announce("Entry removed. Balance " + pesos(balance - latest.amount))
    setEntries(previous => previous.slice(1))
    feedback()
  }

  function reset() {
    setEntries([])
    setLimit(1500)
    setContribution(0)
    announce("Demo reset")
    feedback()
  }

  const [mood, message] = remaining < 0
    ? ["thinking", "You’re " + pesos(-remaining) + " over this week’s limit. Take a look at your recent purchases."]
    : remaining <= limit * .2
      ? ["thinking", pesos(remaining) + " left this week. What do you still need before payday?"]
      : latest === bill ? ["celebrate", "Mobile plan paid! I’ve updated your GCash balance."]
      : latest?.amount > 0 ? ["celebrate", "Payout received! How much would you like to save?"]
      : latest ? ["wave", latest.name + " logged. You’ve got " + pesos(remaining) + " left this week."]
      : ["wave", "Hi, I’m Kuri! Try a sample purchase and I’ll help you keep an eye on your week."]

  return { notice, mood, message, contribution, setContribution, entries, wallets, limit, setLimit, income, expenses, spent, remaining, balance, add, undo, reset }
}
