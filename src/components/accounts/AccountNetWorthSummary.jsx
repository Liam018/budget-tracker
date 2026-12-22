import { useState } from "react"
import { motion } from "motion/react"
import { MorphIcon } from "morphicons/react"
import { Eye, EyeOff } from "lucide"
import {
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  ChevronUp,
  Loader2,
} from "lucide-react"
import { CountryFlag } from "../ui"
import { formatCurrency } from "../../services/accountService"
import { useAnimatedNumber } from "../../hooks/useAnimatedNumber"
import { NEU } from "../../lib/neu"
import { neuButtonHover, neuButtonTap } from "../../lib/animations"
import { triggerHaptic } from "../../lib/haptics"

const STORAGE_KEY_MINIMIZED = "bt_accounts_networth_minimized"
const STORAGE_KEY_PRIVACY = "bt_accounts_networth_show"
const BASE_CURRENCY = "PHP"

/**
 * AccountNetWorthSummary — Neumorphic hero card summarizing
 * total net worth, assets, and liabilities.
 *
 * Supports collapsible minimize state, privacy peek toggle,
 * and live exchange-rate conversion from base currency (PHP).
 */
export default function AccountNetWorthSummary({
  metrics = {},
  currency = BASE_CURRENCY,
  exchangeRates = null,
  isLoadingRate = false,
  onOpenCurrencyModal,
}) {
  const {
    netWorth = 0,
    totalAssets = 0,
    totalLiabilities = 0,
    activeCount = 0,
  } = metrics

  // Minimized state with localStorage persistence
  const [isMinimized, setIsMinimized] = useState(() => {
    if (typeof window === "undefined") return false
    return localStorage.getItem(STORAGE_KEY_MINIMIZED) === "true"
  })

  // Privacy peek state with localStorage persistence
  const [showBalance, setShowBalance] = useState(() => {
    if (typeof window === "undefined") return true
    return localStorage.getItem(STORAGE_KEY_PRIVACY) !== "false"
  })

  const activeRate =
    currency === BASE_CURRENCY ? 1 : (exchangeRates?.[currency] ?? null)
  const displayCurrency = activeRate !== null ? currency : BASE_CURRENCY
  const multiplier = activeRate ?? 1

  const convertedNetWorth = netWorth * multiplier
  const convertedAssets = totalAssets * multiplier
  const convertedLiabilities = totalLiabilities * multiplier

  const animatedNetWorth = useAnimatedNumber(convertedNetWorth)
  const animatedAssets = useAnimatedNumber(convertedAssets)
  const animatedLiabilities = useAnimatedNumber(convertedLiabilities)

  const toggleMinimized = () => {
    setIsMinimized((prev) => {
      const next = !prev
      localStorage.setItem(STORAGE_KEY_MINIMIZED, String(next))
      return next
    })
    triggerHaptic("light")
  }

  const toggleShowBalance = () => {
    setShowBalance((prev) => {
      const next = !prev
      localStorage.setItem(STORAGE_KEY_PRIVACY, String(next))
      return next
    })
    triggerHaptic("light")
  }

  const totalVolume = Math.max(0, totalAssets) + Math.max(0, totalLiabilities)
  const assetRatio = totalVolume > 0 ? Math.round((Math.max(0, totalAssets) / totalVolume) * 100) : 100

  return (
    <div
      className={`rounded-2xl sm:rounded-3xl relative select-none transition-shadow duration-200 overflow-hidden ${
        isMinimized ? "group" : ""
      }`}
      style={{
        background: NEU.bg,
        boxShadow: isMinimized ? NEU.insetSm : NEU.raised,
      }}
    >
      {/* ── Top Header Row (Always Mounted) ── */}
      <div
        onClick={isMinimized ? toggleMinimized : undefined}
        className={`flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4.5 ${
          isMinimized ? "cursor-pointer" : ""
        }`}
        title={isMinimized ? "Click to expand details" : undefined}
      >
        {/* Brand Icon & Net Worth Title/Preview */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="min-w-0">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-400 block leading-tight">
              {isMinimized
                ? "Net Worth"
                : `${activeCount} ${activeCount === 1 ? "Active Account" : "Active Accounts"}`}
            </span>
            {isMinimized ? (
              <p className="text-sm sm:text-base font-black text-neutral-800 tracking-tight font-mono tabular-nums truncate group-hover:text-brand-600 transition-colors">
                {showBalance ? formatCurrency(animatedNetWorth, displayCurrency) : "••••••••"}
              </p>
            ) : (
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-500">
                Total Net Worth
              </h2>
            )}
          </div>
        </div>

        {/* Quick Badges & Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Mini Badges shown when minimized */}
          {isMinimized && (
            <>
              <div
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold text-emerald-600 font-mono"
                style={{
                  background: NEU.bg,
                  boxShadow: NEU.raisedSm,
                }}
              >
                <ArrowUpRight size={12} strokeWidth={2.6} />
                <span>{showBalance ? formatCurrency(animatedAssets, displayCurrency) : "••••"}</span>
              </div>

              {convertedLiabilities > 0 && (
                <div
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold text-rose-600 font-mono"
                  style={{
                    background: NEU.bg,
                    boxShadow: NEU.raisedSm,
                  }}
                >
                  <ArrowDownRight size={12} strokeWidth={2.6} />
                  <span>
                    {showBalance ? formatCurrency(animatedLiabilities, displayCurrency) : "••••"}
                  </span>
                </div>
              )}
            </>
          )}

          {/* Privacy Peek Button */}
          <motion.button
            whileHover={neuButtonHover}
            whileTap={neuButtonTap}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleShowBalance()
            }}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
            style={{
              background: NEU.bg,
              boxShadow: NEU.raisedSm,
            }}
            title={showBalance ? "Hide balance" : "Show balance"}
            aria-label={showBalance ? "Hide balance" : "Show balance"}
          >
            <MorphIcon
              icon={showBalance ? Eye : EyeOff}
              size={14}
              strokeWidth={2.4}
              spring="snappy"
            />
          </motion.button>

          {/* Minimize / Expand Toggle Button */}
          <motion.button
            whileHover={neuButtonHover}
            whileTap={neuButtonTap}
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleMinimized()
            }}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 h-8 rounded-xl text-xs font-bold text-brand-600 hover:text-brand-700 cursor-pointer"
            style={{
              background: NEU.bg,
              boxShadow: NEU.raisedSm,
            }}
            title={isMinimized ? "Expand Net Worth Summary" : "Minimize Summary"}
            aria-label={isMinimized ? "Expand Net Worth Summary" : "Minimize Summary"}
          >
            {isMinimized ? (
              <>
                <span className="hidden sm:inline">Details</span>
                <ChevronDown size={14} strokeWidth={2.6} />
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Minimize</span>
                <ChevronUp size={14} strokeWidth={2.6} />
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* ── Collapsible Body (Smooth CSS Grid Accordion) ── */}
      <div
        aria-hidden={isMinimized}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
          isMinimized ? "grid-rows-[0fr] opacity-0 pointer-events-none" : "grid-rows-[1fr] opacity-100"
        }`}
      >
        <div className="overflow-hidden min-h-0">
          <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-1 space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Middle: Net Worth Large Typography + Currency Selector */}
              <div className="min-w-0 space-y-1">
                <div className="flex items-center flex-wrap gap-2.5">
                  <p className="text-3xl sm:text-4xl font-black text-neutral-800 tracking-tight font-mono tabular-nums truncate">
                    {showBalance ? formatCurrency(animatedNetWorth, displayCurrency) : "••••••••••"}
                  </p>

                  {onOpenCurrencyModal ? (
                    <motion.button
                      whileHover={neuButtonHover}
                      whileTap={neuButtonTap}
                      type="button"
                      onClick={onOpenCurrencyModal}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold text-neutral-600 hover:text-brand-600 transition-colors cursor-pointer shrink-0"
                      style={{
                        background: NEU.bg,
                        boxShadow: NEU.raisedSm,
                      }}
                      title="Change display currency"
                      aria-label="Change display currency"
                    >
                      <CountryFlag code={displayCurrency} size="sm" />
                      <span>{displayCurrency}</span>
                      {isLoadingRate ? (
                        <Loader2 size={12} className="animate-spin text-brand-600" />
                      ) : (
                        <ChevronDown size={12} strokeWidth={2.5} className="text-neutral-400" />
                      )}
                    </motion.button>
                  ) : (
                    <span className="text-xs font-bold text-neutral-400 font-sans shrink-0">
                      {displayCurrency}
                    </span>
                  )}
                </div>

                {currency !== BASE_CURRENCY && activeRate !== null && (
                  <p className="text-[11px] font-semibold text-neutral-400 font-mono">
                    1 {BASE_CURRENCY} = {activeRate < 0.01 ? activeRate.toFixed(6) : activeRate.toFixed(4)} {currency}
                  </p>
                )}
              </div>

              {/* Breakdown Pills (Assets vs Liabilities) */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full md:w-auto">
                {/* Total Assets */}
                <div
                  className="p-3 sm:p-4 rounded-2xl flex items-center gap-2.5 sm:gap-3 min-w-0 sm:min-w-44"
                  style={{
                    background: NEU.bg,
                    boxShadow: NEU.insetSm,
                  }}
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center shrink-0">
                    <ArrowUpRight size={16} strokeWidth={2.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 truncate">
                      Total Assets
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-emerald-600 tracking-tight truncate font-mono tabular-nums">
                      {showBalance ? formatCurrency(animatedAssets, displayCurrency) : "••••••••"}
                    </p>
                  </div>
                </div>

                {/* Total Liabilities */}
                <div
                  className="p-3 sm:p-4 rounded-2xl flex items-center gap-2.5 sm:gap-3 min-w-0 sm:min-w-44"
                  style={{
                    background: NEU.bg,
                    boxShadow: NEU.insetSm,
                  }}
                >
                  <div className="w-8 h-8 rounded-xl bg-rose-500/15 text-rose-600 flex items-center justify-center shrink-0">
                    <ArrowDownRight size={16} strokeWidth={2.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 truncate">
                      Liabilities
                    </p>
                    <p className="text-sm sm:text-base font-extrabold text-rose-600 tracking-tight truncate font-mono tabular-nums">
                      {showBalance ? formatCurrency(animatedLiabilities, displayCurrency) : "••••••••"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Assets vs Liabilities Proportion Bar */}
            {totalVolume > 0 && (
              <div className="space-y-1.5">
                <div
                  className="h-2 w-full rounded-full overflow-hidden p-0.5 flex gap-0.5"
                  style={{
                    background: NEU.bg,
                    boxShadow: NEU.insetSm,
                  }}
                >
                  {showBalance ? (
                    <>
                      {assetRatio > 0 && (
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                          style={{ width: `${assetRatio}%` }}
                        />
                      )}
                      {assetRatio < 100 && (
                        <div
                          className="h-full rounded-full bg-rose-500 transition-all duration-300"
                          style={{ width: `${100 - assetRatio}%` }}
                        />
                      )}
                    </>
                  ) : (
                    <div className="h-full w-full rounded-full bg-neutral-300/60" />
                  )}
                </div>
                <div className="flex items-center justify-between text-[10px] font-bold text-neutral-400">
                  <span>{showBalance ? `Assets ${assetRatio}%` : "Assets ••%"}</span>
                  <span>{showBalance ? `Liabilities ${100 - assetRatio}%` : "Liabilities ••%"}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
