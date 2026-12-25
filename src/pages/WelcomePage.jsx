import { useState, useEffect } from "react"
import { usePWAInstall } from "../hooks/usePWAInstall"
import { Navigate, useLocation } from "react-router-dom"
import { MotionConfig } from "motion/react"
import { useAuth } from "../hooks/useAuth"
import { playTone } from "../components/mascot/vaultyEngine"
import { triggerHaptic } from "../lib/haptics"
import { toast } from "../components/ui"
import {
  WelcomeNavbar, WelcomeHeroSection, WelcomePhilosophySection,
  WelcomeRoVaultSection, WelcomeFeaturesSection, WelcomeComparisonSection,
  WelcomeFinalCTA, WelcomeFooter, WelcomeStickyBar,
} from "../features/welcome"
import { useWelcomeDemo } from "../features/welcome/useWelcomeDemo"
import "../features/welcome/welcome.css"

export default function WelcomePage() {
  const { user, loading } = useAuth()
  const location = useLocation()
  const [sound, setSound] = useState(() => localStorage.getItem("kuri_sound") === "true")
  const [tool, setTool] = useState("Quick add")
  const pwa = usePWAInstall()
  const [open, setOpen] = useState(false)
  const install = { ...pwa, open, setOpen, available: !pwa.isInstalled && (pwa.isIOS || pwa.isInstallable) }
  const [demoVisible, setDemoVisible] = useState(false)
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    if (new URLSearchParams(location.search).get("reason") === "session_expired") {
      toast.warning("Session expired", { description: "You were signed out automatically. Please log in again.", duration: 6000 })
      window.history.replaceState(window.history.state, "", "/welcome")
    }
  }, [location.search])

  useEffect(() => {
    const section = document.getElementById("hero")
    if (!section) return
    const observer = new IntersectionObserver(([hero]) => {
      setSticky(!hero.isIntersecting && hero.boundingClientRect.bottom <= 80)
    }, { rootMargin: "-80px 0px 0px" })
    observer.observe(section)
    const preview = new IntersectionObserver(([panel]) => setDemoVisible(panel.isIntersecting))
    preview.observe(document.querySelector(".welcome-preview"))
    return () => {
      observer.disconnect()
      preview.disconnect()
    }
  }, [])

  function toggleSound() {
    localStorage.setItem("kuri_sound", String(!sound))
    if (!sound) playTone("coin", true)
    setSound(!sound)
    triggerHaptic("light")
  }

  function feedback() {
    playTone("coin", sound)
    triggerHaptic("light")
  }

  const demo = useWelcomeDemo(feedback)

  if (!loading && user) return <Navigate to="/" replace />

  return (
    <MotionConfig reducedMotion="user">
      <div className="welcome">
        <a href="#welcome-content" className="welcome-skip">Skip to content</a>
        <WelcomeNavbar soundEnabled={sound} onToggleSound={toggleSound} />
        <main id="welcome-content">
          <WelcomeHeroSection demo={demo} onPokeMascot={feedback} onBudget={() => setTool("Budget")} />
          <WelcomePhilosophySection />
          <WelcomeFeaturesSection demo={demo} tab={tool} setTab={setTool} onInteract={feedback} />
          <WelcomeComparisonSection demo={demo} />
          <WelcomeRoVaultSection key={demo.message} demo={demo} onInteract={feedback} />
          <WelcomeFinalCTA install={install} />
        </main>
        <WelcomeFooter />
        <WelcomeStickyBar show={install.available && sticky && !demoVisible} install={install} />
        <span className="sr-only" role="status">{demo.notice}</span>
      </div>
    </MotionConfig>
  )
}
