import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Download, ChevronDown, X } from "lucide-react"
import { triggerHaptic } from "../../lib/haptics"
import { NEU } from "../../lib/neu"
import kuriLogo from "../../assets/kuri-logo-2.png"

/**
 * WelcomeStickyBar — Mobile Floating Quick-Action & PWA Bar
 *
 * Features:
 * - Direct "Add to Home Screen / Install" button prominent on mobile
 * - Interactive confirmation modal for instant installation (triggers native prompt or visual iOS steps)
 * - Auto-Minimizing: Automatically contracts into a subtle floating capsule after 5s of inactivity
 * - Pure subtle Neumorphism: Matches Kuri's signature palette (#edf0f7) with tactile button depressions
 * - Safe-area aware for iPhone Home Indicator and Android gesture navigation
 */
export function WelcomeStickyBar({ show, install }) {
  const [isMinimized, setIsMinimized] = useState(false)
  const { open, setOpen, available: canInstall, isIOS, promptInstall } = install
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const dialog = useRef(null)

  useEffect(() => {
    if (!show || open || isMinimized || hovered || focused) return
    const timer = setTimeout(() => setIsMinimized(true), 5000)
    return () => clearTimeout(timer)
  }, [show, open, isMinimized, hovered, focused])

  useEffect(() => {
    const sheet = dialog.current
    if (open) sheet.showModal()
    else sheet.close()
  }, [open])

  function handleOpenInstallModal() {
    triggerHaptic("light")
    setOpen(true)
  }

  function handleExpand() {
    triggerHaptic("light")
    setIsMinimized(false)
  }

  function handleManualMinimize(e) {
    e.stopPropagation()
    triggerHaptic("light")
    setIsMinimized(true)
  }

  return (
    <>
      <AnimatePresence>
        {show && (
          <div
            className="fixed inset-x-3 z-40 sm:hidden flex justify-center pointer-events-none"
            style={{
              bottom: "max(0.75rem, env(safe-area-inset-bottom, 0.75rem))",
            }}
            onPointerEnter={e => { if (e.pointerType === "mouse") setHovered(true) }}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            role="complementary"
            aria-label="Quick action and install bar"
          >
            {isMinimized ? (
              /* Minimized Floating Vault Pill */
              <motion.button
                key="minimized-pill"
                type="button"
                layoutId="welcomeStickyBarSurface"
                initial={{ scale: 0.85, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: 16 }}
                whileTap={{ scale: 0.94 }}
                onClick={handleExpand}
                className="pointer-events-auto h-11 px-3.5 rounded-full flex items-center gap-2.5 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.14)] cursor-pointer"
                style={{
                  background: "var(--neu-bg)",
                }}
                aria-label="Expand quick actions"
              >
                <img
                  src={kuriLogo}
                  alt="Kuri"
                  className="w-6 h-6 object-contain shrink-0 drop-shadow-sm select-none"
                  draggable="false"
                />
                <span className="text-xs font-bold text-neutral-800 tracking-tight">
                  {canInstall ? "Add to Home" : "Get Kuri"}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-600 animate-pulse" />
              </motion.button>
            ) : (
              /* Full Neumorphic Quick Actions Bar */
              <motion.div
                key="expanded-bar"
                layoutId="welcomeStickyBarSurface"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-auto w-full max-w-md p-2 rounded-2xl flex items-center justify-between gap-1.5 shadow-[0_12px_32px_-6px_rgba(0,0,0,0.16)]"
                style={{
                  background: "var(--neu-bg)",
                }}
              >
                {/* Brand / Mascot Info */}
                <div className="hidden min-[355px]:flex items-center gap-2 pl-1 min-w-0">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: "var(--neu-bg)",
                      boxShadow: "var(--neu-raised-sm)",
                    }}
                  >
                    <img
                      src={kuriLogo}
                      alt="Kuri"
                      className="w-6 h-6 object-contain shrink-0 drop-shadow-sm select-none pointer-events-none"
                      draggable="false"
                    />
                  </div>
                  <div className="hidden min-[410px]:flex flex-col leading-none truncate">
                    <span className="text-xs font-black text-neutral-900 tracking-tight">
                      Kuri
                    </span>
                    <span className="text-[11px] text-neutral-600 font-semibold mt-0.5 truncate">
                      Smart, not kuripot
                    </span>
                  </div>
                </div>

                {/* Actions: Add to Home / Install + Start Free + Minimize */}
                <div className="flex items-center gap-1.5 shrink-0 mx-auto min-[355px]:mx-0">
                  {/* Direct Add to Home Button */}
                  {canInstall && (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94, boxShadow: NEU.pressed }}
                      onClick={handleOpenInstallModal}
                      className="min-h-11 min-w-11 px-2.5 rounded-xl text-[11px] font-extrabold text-indigo-700 inline-flex items-center gap-1 cursor-pointer transition-colors"
                      style={{
                        background: "rgba(238, 242, 255, 0.9)",
                        boxShadow: "var(--neu-raised-sm)",
                      }}
                      title="Add Kuri to Home Screen"
                      aria-label="Add Kuri to Home Screen"
                    >
                      <Download size={13} className="text-indigo-600" />
                      <span className="hidden min-[440px]:inline">Add to Home</span>
                    </motion.button>
                  )}

                  {/* Start Free Primary Button */}
                  <Link
                    to="/register"
                    className="btn-primary !w-auto min-h-11 py-0 px-3.5 !rounded-full text-xs font-bold flex items-center gap-1 shrink-0 active:scale-95 transition-transform"
                    aria-label="Get started free"
                  >
                    <span>Get started free</span>
                    <ArrowRight size={12} />
                  </Link>

                  {/* Manual Minimize Chevron */}
                  <button
                    type="button"
                    onClick={handleManualMinimize}
                    className="size-11 rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-700 active:scale-90 transition-transform cursor-pointer shrink-0"
                    title="Minimize"
                    aria-label="Minimize quick actions bar"
                  >
                    <ChevronDown size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>

      <dialog ref={dialog} aria-labelledby="install-title" className="install-sheet"
        onCancel={() => setOpen(false)} onClick={e => { if (e.target === dialog.current) setOpen(false) }}>
        <div>
          <div className="welcome-row">
            <h2 id="install-title">Install Kuri</h2>
            <button aria-label="Close" onClick={() => setOpen(false)}><X /></button>
          </div>
          <p>{isIOS ? "In Safari, tap Share, then Add to Home Screen. Tap Add to confirm." :
            "Add Kuri to your device for quick access to your budget."}</p>
          <div className="welcome-buttons">
            {!isIOS && <button className="btn-primary welcome-primary" onClick={async () => {
              await promptInstall()
              setOpen(false)
            }}><Download size={18} /> Install</button>}
            <button onClick={() => setOpen(false)}>{isIOS ? "Got it" : "Maybe later"}</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
export default WelcomeStickyBar
