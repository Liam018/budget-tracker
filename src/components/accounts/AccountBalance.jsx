import { useState } from "react"
import { MorphIcon } from "morphicons/react"
import { Eye, EyeOff } from "lucide"
import { formatCurrency } from "../../services/accountService"
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber"
import { triggerHaptic } from "../../lib/haptics"

/**
 * AccountBalance — Displays account balance with privacy peek toggle (show/hide),
 * credit card liability status, and currency formatting.
 */
export default function AccountBalance({
  accountId,
  balance = 0,
  currency = "PHP",
  originalBalance,
  originalCurrency,
  isCredit = false,
}) {
  const storageKey = accountId ? `bt_account_show_${accountId}` : null
  const [showBalance, setShowBalance] = useState(() => {
    if (!storageKey || typeof window === "undefined") return true
    return localStorage.getItem(storageKey) !== "false"
  })
  const numBalance = parseFloat(balance) || 0
  const animatedBalance = useAnimatedNumber(numBalance)
  const showOriginal =
    originalBalance !== undefined &&
    originalCurrency &&
    originalCurrency !== currency

  const toggleBalance = (e) => {
    e.stopPropagation()
    setShowBalance((prev) => {
      const next = !prev
      if (storageKey) {
        localStorage.setItem(storageKey, String(next))
      }
      return next
    })
    triggerHaptic("light")
  }

  return (
    <div className="text-right min-w-0 flex-1">
      <div className="flex items-center justify-end gap-1 mb-0.5">
        <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">
          {isCredit ? "Outstanding" : "Balance"}
        </span>
        <button
          type="button"
          onClick={toggleBalance}
          className="p-0.5 rounded text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
          title={showBalance ? "Hide balance" : "Show balance"}
          aria-label={showBalance ? "Hide balance" : "Show balance"}
        >
          <MorphIcon
            icon={showBalance ? Eye : EyeOff}
            size={11}
            strokeWidth={2.4}
            spring="snappy"
          />
        </button>
      </div>

      <p
        className={`text-base sm:text-lg font-black tracking-tight font-mono tabular-nums truncate ${
          isCredit
            ? "text-rose-600"
            : numBalance >= 0
            ? "text-neutral-800"
            : "text-rose-600"
        }`}
      >
        {showBalance ? formatCurrency(animatedBalance, currency) : "••••••••"}
      </p>

      {showOriginal && (
        <p className="text-[10px] font-semibold text-neutral-400 font-mono tabular-nums mt-0.5">
          ≈ {showBalance ? formatCurrency(originalBalance, originalCurrency) : "••••"}
        </p>
      )}
    </div>
  )
}
