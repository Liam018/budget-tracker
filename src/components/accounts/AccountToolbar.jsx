import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Search, X, RefreshCw, Plus, ArrowUpDown } from "lucide-react"
import { NEU } from "../../lib/neu"
import { neuButtonHover, neuButtonTap } from "../../lib/animations"

const SORT_OPTIONS = [
  { id: "default", label: "Default", shortLabel: "Sort" },
  { id: "balance_desc", label: "Highest balance", shortLabel: "Highest" },
  { id: "balance_asc", label: "Lowest balance", shortLabel: "Lowest" },
  { id: "name_asc", label: "Name A–Z", shortLabel: "Name" },
]

/**
 * AccountToolbar — Action toolbar containing the search input, custom sort popover,
 * accounts counter, refresh button, and 'Add Account' button.
 */
export default function AccountToolbar({
  searchQuery,
  onSearchChange,
  sortBy = "default",
  onSortChange,
  count = 0,
  isRefreshing = false,
  onRefresh,
  onAddAccount,
  selectedType = "all",
}) {
  const [isSortOpen, setIsSortOpen] = useState(false)
  const sortMenuRef = useRef(null)

  useEffect(() => {
    if (!isSortOpen) return

    function handleClickOutside(e) {
      if (sortMenuRef.current && !sortMenuRef.current.contains(e.target)) {
        setIsSortOpen(false)
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") setIsSortOpen(false)
    }

    document.addEventListener("pointerdown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isSortOpen])

  const activeSort = SORT_OPTIONS.find((opt) => opt.id === sortBy) || SORT_OPTIONS[0]
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
      {/* Search Input */}
      <div className="flex items-center gap-2 flex-1 max-w-md">
        <div
          className="flex items-center gap-2.5 px-3.5 h-10 rounded-xl w-full transition-shadow focus-within:ring-2 focus-within:ring-brand-500/20"
          style={{
            background: NEU.bg,
            boxShadow: NEU.insetSm,
          }}
        >
          <Search
            size={14}
            strokeWidth={2.4}
            className="text-neutral-400 shrink-0"
          />
          <input
            type="text"
            placeholder={
              selectedType === "archived"
                ? "Search archived accounts..."
                : "Search accounts by name or institution..."
            }
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-neutral-800 outline-none placeholder:text-neutral-400"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="text-neutral-400 hover:text-neutral-700 p-0.5 cursor-pointer rounded-md transition-colors"
              title="Clear search"
            >
              <X size={14} strokeWidth={2.4} />
            </button>
          )}
        </div>
      </div>

      {/* Action Controls & Match Counter */}
      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
        <span className="text-xs font-bold text-neutral-500 hidden lg:inline-block mr-1">
          {count} {count === 1 ? "account" : "accounts"}
        </span>

        {/* Custom Sort Popover */}
        {onSortChange && (
          <div ref={sortMenuRef} className="relative shrink-0">
            <motion.button
              type="button"
              whileHover={neuButtonHover}
              whileTap={neuButtonTap}
              onClick={() => setIsSortOpen((prev) => !prev)}
              title="Sort accounts"
              aria-label="Sort accounts"
              aria-expanded={isSortOpen}
              className={`h-10 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer select-none flex items-center justify-center gap-1.5 ${
                sortBy !== "default"
                  ? "text-brand-600 font-extrabold"
                  : "text-neutral-600 hover:text-neutral-800"
              }`}
              style={{
                background: NEU.bg,
                boxShadow: isSortOpen ? NEU.insetSm : NEU.raisedSm,
              }}
            >
              <ArrowUpDown size={14} strokeWidth={2.4} />
              <span>{activeSort.shortLabel}</span>
            </motion.button>

            <AnimatePresence>
              {isSortOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 4 }}
                  transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 top-full mt-2 z-50 min-w-44 p-1.5 rounded-2xl border border-neutral-200/80 text-left"
                  style={{
                    background: "#edf0f7",
                    boxShadow:
                      "0 14px 32px -4px rgba(0, 0, 0, 0.2), 0 4px 12px -2px rgba(0, 0, 0, 0.1), -3px -3px 8px rgba(255, 255, 255, 0.85)",
                  }}
                >
                  <p className="text-[10px] font-black uppercase tracking-wider text-neutral-400 px-3 py-1">
                    Sort by
                  </p>
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        onSortChange(opt.id)
                        setIsSortOpen(false)
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center justify-between ${
                        sortBy === opt.id
                          ? "text-brand-600 font-black"
                          : "text-neutral-700 hover:text-neutral-900 hover:bg-neutral-200/50"
                      }`}
                      style={{
                        background: sortBy === opt.id ? "rgba(99, 102, 241, 0.08)" : undefined,
                      }}
                    >
                      <span>{opt.label}</span>
                      {sortBy === opt.id && (
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600" />
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Refresh Button */}
        <motion.button
          whileHover={neuButtonHover}
          whileTap={neuButtonTap}
          onClick={onRefresh}
          disabled={isRefreshing}
          title="Refresh accounts"
          className="w-10 h-10 rounded-xl flex items-center justify-center text-neutral-500 hover:text-brand-600 transition-colors cursor-pointer shrink-0"
          style={{
            background: NEU.bg,
            boxShadow: isRefreshing ? NEU.insetSm : NEU.raisedSm,
          }}
        >
          <RefreshCw
            size={15}
            strokeWidth={2.4}
            className={isRefreshing ? "animate-spin text-brand-600" : "text-neutral-500"}
          />
        </motion.button>

        {/* Add Account Button */}
        <motion.button
          whileHover={neuButtonHover}
          whileTap={neuButtonTap}
          onClick={onAddAccount}
          className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl text-xs sm:text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm cursor-pointer transition-all shrink-0"
        >
          <Plus size={16} strokeWidth={2.6} />
          <span>Add Account</span>
        </motion.button>
      </div>
    </div>
  )
}
