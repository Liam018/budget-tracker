import { motion } from "motion/react"
import { Check, Circle } from "lucide-react"

export default function PasswordRequirements({ password = "", isFocused = false }) {
  // Show rules when user starts typing or when the field is focused
  const shouldShow = isFocused || password.length > 0

  const rules = [
    {
      id: "min-length",
      label: "At least 8 characters",
      passed: password.length >= 8,
    },
    {
      id: "has-letter",
      label: "At least one letter (a-z, A-Z)",
      passed: /[a-zA-Z]/.test(password),
    },
    {
      id: "has-number",
      label: "At least one number (0-9)",
      passed: /\d/.test(password),
    },
  ]

  const allPassed = rules.every((r) => r.passed)

  return (
    <div
      aria-hidden={!shouldShow}
      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
        shouldShow ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
      }`}
    >
      <div className="overflow-hidden min-h-0">
        <div className="pt-2">
          <div
            className="p-3 rounded-xl"
            style={{
              background: "var(--neu-bg)",
              boxShadow: "var(--neu-inset-sm)",
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Password Requirements
              </span>
              {allPassed && (
                <span className="text-[11px] font-medium text-emerald-600">
                  All requirements met!
                </span>
              )}
            </div>

            <ul className="space-y-1.5 text-xs">
              {rules.map((rule) => (
                <li
                  key={rule.id}
                  className={`flex items-center gap-2 transition-colors duration-150 ${
                    rule.passed
                      ? "text-emerald-600 font-medium"
                      : "text-neutral-500"
                  }`}
                >
                  {rule.passed ? (
                    <motion.div
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.15 }}
                      className="shrink-0"
                    >
                      <Check size={13} className="text-emerald-500" strokeWidth={2.5} />
                    </motion.div>
                  ) : (
                    <Circle size={6} className="text-neutral-300 fill-neutral-300 shrink-0 ml-1 mr-1" />
                  )}
                  <span>{rule.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
