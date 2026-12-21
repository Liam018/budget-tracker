import { AnimatePresence, motion } from "motion/react"
import { AlertCircle, RotateCcw } from "lucide-react"
import { NEU } from "../../lib/neu"
import { neuButtonHover, neuButtonTap } from "../../lib/animations"
import AccountCard from "./AccountCard"
import AccountEmptyState from "./AccountEmptyState"

/**
 * AccountGrid — Responsive grid displaying loading skeletons, error state,
 * empty state, search empty state, or animated cards for the filtered accounts.
 */
export default function AccountGrid({
  isLoading,
  error = null,
  totalAccountsCount = 0,
  filteredAccounts = [],
  displayCurrency = "PHP",
  exchangeRates = null,
  onEdit,
  onArchive,
  onDelete,
  onAddAccount,
  onSelectQuickPreset,
  onRetry,
  onResetFilters,
}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-48 rounded-2xl animate-pulse"
            style={{
              background: NEU.bg,
              boxShadow: NEU.insetSm,
            }}
          />
        ))}
      </div>
    )
  }

  if (error && totalAccountsCount === 0) {
    return (
      <div
        className="p-8 sm:p-10 rounded-2xl text-center space-y-3 select-none"
        style={{
          background: NEU.bg,
          boxShadow: NEU.insetSm,
        }}
      >
        <div className="w-11 h-11 rounded-2xl bg-rose-500/10 text-rose-600 mx-auto flex items-center justify-center">
          <AlertCircle size={20} />
        </div>
        <div>
          <p className="text-sm font-extrabold text-neutral-800">
            Couldn&apos;t load your accounts
          </p>
          <p className="text-xs text-neutral-500 mt-1">{error}</p>
        </div>
        {onRetry && (
          <motion.button
            whileHover={neuButtonHover}
            whileTap={neuButtonTap}
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-brand-600 hover:text-brand-700 cursor-pointer"
            style={{
              background: NEU.bg,
              boxShadow: NEU.raisedSm,
            }}
          >
            <RotateCcw size={13} strokeWidth={2.4} />
            <span>Retry</span>
          </motion.button>
        )}
      </div>
    )
  }

  if (totalAccountsCount === 0) {
    return (
      <AccountEmptyState
        onAddAccount={onAddAccount}
        onSelectQuickPreset={onSelectQuickPreset}
      />
    )
  }

  if (filteredAccounts.length === 0) {
    return (
      <div
        className="p-10 rounded-2xl text-center space-y-3 select-none"
        style={{
          background: NEU.bg,
          boxShadow: NEU.insetSm,
        }}
      >
        <p className="text-xs font-bold text-neutral-500">
          No accounts found matching your filter or search.
        </p>
        {onResetFilters && (
          <motion.button
            whileHover={neuButtonHover}
            whileTap={neuButtonTap}
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-brand-600 hover:text-brand-700 cursor-pointer"
            style={{
              background: NEU.bg,
              boxShadow: NEU.raisedSm,
            }}
          >
            <RotateCcw size={13} strokeWidth={2.4} />
            <span>Reset filters</span>
          </motion.button>
        )}
      </div>
    )
  }

  return (
    <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      <AnimatePresence mode="popLayout" initial={false}>
        {filteredAccounts.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
            displayCurrency={displayCurrency}
            exchangeRates={exchangeRates}
            onEdit={onEdit}
            onArchive={onArchive}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
