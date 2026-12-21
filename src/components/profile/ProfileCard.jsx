import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { MorphIcon } from "morphicons/react"
import { Mail, Coins, Pencil, Check, X, Loader2 } from "lucide"
import { CountryFlag } from "../ui"
import { NEU } from "../../lib/neu"
import { neuButtonHover, neuButtonTap } from "../../lib/animations"
import { sanitizeName } from "../../lib/sanitizer"
import { validateField, required, minLength, maxLength } from "../../lib/validators"

/**
 * ProfileCard — Displays user identity, inline name editing,
 * and current default app currency with modal trigger.
 */
export default function ProfileCard({
  displayName,
  email,
  initials,
  currentCurrency,
  onOpenCurrencyModal,
  onUpdateName,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [nameInput, setNameInput] = useState(displayName || "")
  const [error, setError] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  function startEditing() {
    setNameInput(displayName || "")
    setError("")
    setIsEditing(true)
  }

  function cancelEditing() {
    if (isSaving) return
    setNameInput(displayName || "")
    setError("")
    setIsEditing(false)
  }

  function validateName(value) {
    const cleaned = sanitizeName(value)
    return validateField(
      cleaned,
      required("Full name"),
      minLength(2, "Full name"),
      maxLength(80, "Full name")
    )
  }

  async function handleSave(e) {
    e.preventDefault()
    const cleaned = sanitizeName(nameInput)
    const validationError = validateName(cleaned)
    if (validationError) {
      setError(validationError)
      return
    }

    if (cleaned === displayName) {
      setIsEditing(false)
      return
    }

    if (!onUpdateName) {
      setIsEditing(false)
      return
    }

    setIsSaving(true)
    setError("")
    try {
      await onUpdateName(cleaned)
      setIsEditing(false)
    } catch (err) {
      setError(err?.message || "Could not update name. Please try again.")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      className="rounded-2xl sm:rounded-3xl p-4 sm:p-7"
      style={{
        background: "var(--neu-bg)",
        boxShadow: "var(--neu-raised)",
      }}
    >
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
        {/* Avatar matching AppHeader design */}
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold text-white shadow-sm sm:shadow-md shrink-0 select-none"
          style={{
            background: "linear-gradient(145deg, #6366f1, #4338ca)",
          }}
        >
          {initials}
        </div>

        <div className="flex-1 min-w-0 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="min-w-0 w-full">
              {isEditing ? (
                <form onSubmit={handleSave} className="space-y-1.5" noValidate>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div
                      className={`flex items-center h-10 px-3 rounded-xl border transition-all flex-1 min-w-0 ${
                        error ? "border-rose-400" : "border-neutral-300/40"
                      }`}
                      style={{
                        background: NEU.bg,
                        boxShadow: NEU.insetSm,
                      }}
                    >
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => {
                          setNameInput(e.target.value)
                          if (error) setError("")
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Escape") cancelEditing()
                        }}
                        placeholder="Your full name"
                        aria-label="Full name"
                        maxLength={80}
                        disabled={isSaving}
                        autoFocus
                        className="w-full bg-transparent text-sm sm:text-base font-extrabold text-neutral-800 outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-center sm:justify-start gap-2 shrink-0">
                      <motion.button
                        whileHover={neuButtonHover}
                        whileTap={neuButtonTap}
                        type="submit"
                        disabled={isSaving}
                        className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 transition-all cursor-pointer select-none shadow-sm"
                      >
                        {isSaving ? (
                          <MorphIcon icon={Loader2} size={14} className="animate-spin" />
                        ) : (
                          <MorphIcon icon={Check} size={14} strokeWidth={2.4} />
                        )}
                        <span>{isSaving ? "Saving..." : "Save"}</span>
                      </motion.button>

                      <motion.button
                        whileHover={neuButtonHover}
                        whileTap={neuButtonTap}
                        type="button"
                        onClick={cancelEditing}
                        disabled={isSaving}
                        aria-label="Cancel editing name"
                        className="inline-flex items-center justify-center gap-1 h-10 px-3 rounded-xl text-xs font-bold text-neutral-600 hover:text-neutral-800 disabled:opacity-50 transition-all cursor-pointer select-none"
                        style={{
                          background: NEU.bg,
                          boxShadow: NEU.raisedSm,
                        }}
                      >
                        <MorphIcon icon={X} size={14} strokeWidth={2.2} />
                        <span>Cancel</span>
                      </motion.button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="text-[11px] font-semibold text-rose-600 text-center sm:text-left"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>
              ) : (
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h2 className="text-lg sm:text-xl font-extrabold text-neutral-800 tracking-tight truncate">
                    {displayName}
                  </h2>
                  {onUpdateName && (
                    <motion.button
                      whileHover={neuButtonHover}
                      whileTap={neuButtonTap}
                      type="button"
                      onClick={startEditing}
                      aria-label="Edit name"
                      title="Edit name"
                      className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-neutral-500 hover:text-brand-600 transition-colors cursor-pointer shrink-0 select-none"
                      style={{
                        background: NEU.bg,
                        boxShadow: NEU.raisedSm,
                      }}
                    >
                      <MorphIcon icon={Pencil} size={13} strokeWidth={2.2} />
                    </motion.button>
                  )}
                </div>
              )}

              <p className="text-xs sm:text-sm text-neutral-500 flex items-center justify-center sm:justify-start gap-1.5 mt-1 truncate">
                <MorphIcon icon={Mail} size={13} className="text-neutral-400 shrink-0" strokeWidth={2} />
                <span className="truncate">{email}</span>
              </p>
            </div>
          </div>

          {/* Default Currency Box */}
          <div className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-neutral-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                Default App Currency
              </p>
              <div className="flex items-center gap-2 mt-1">
                <CountryFlag code={currentCurrency.code} size="md" />
                <p className="text-xs sm:text-base font-extrabold text-neutral-800 truncate">
                  {currentCurrency.name} ({currentCurrency.symbol} {currentCurrency.code})
                </p>
              </div>
            </div>

            {/* Change Currency Button (Tactile Pressed Neumorphism) */}
            <motion.button
              whileHover={neuButtonHover}
              whileTap={neuButtonTap}
              onClick={onOpenCurrencyModal}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-brand-600 hover:text-brand-700 transition-all cursor-pointer w-full sm:w-auto shrink-0 select-none"
              style={{
                background: NEU.bg,
                boxShadow: NEU.raisedSm,
              }}
            >
              <MorphIcon icon={Coins} size={14} strokeWidth={2} className="text-brand-600" />
              Change Currency
              {/* <MorphIcon icon={ChevronDown} size={13} strokeWidth={2} className="text-brand-600" /> */}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
