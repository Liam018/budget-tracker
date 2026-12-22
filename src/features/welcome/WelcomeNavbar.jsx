import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X, Volume2, VolumeX } from "lucide-react"
import logo from "../../assets/kuri-logo-2.png"

const links = [
  ["features", "Features"], ["demo", "Live demo"],
  ["comparison", "Why Kuri"], ["ro-vault", "Meet Kuri"],
]

export function WelcomeNavbar({ soundEnabled, onToggleSound }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("")
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean)
    function update() {
      setScrolled(window.scrollY > 8)
      const current = sections.find(section => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= 110 && bottom > 110
      })
      setActive(current?.id ?? "")
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  const toggle = useRef(null)
  const Sound = soundEnabled ? Volume2 : VolumeX
  const MenuIcon = open ? X : Menu

  return (
    <header className="welcome-header" data-scrolled={scrolled}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
      onKeyDown={e => {
        if (open && e.key === "Escape") {
          setOpen(false)
          toggle.current.focus()
        }
      }}>
      <div className="welcome-wrap welcome-bar">
        <a className="welcome-logo" href="#hero" onClick={() => setOpen(false)}>
          <img src={logo} width="40" height="40" alt="" />Kuri
        </a>
        <div className="welcome-actions">
          <button onClick={onToggleSound} aria-label="Sound effects" aria-pressed={soundEnabled}>
            <Sound size={19} aria-hidden="true" />
          </button>
          <Link className="welcome-secondary" to="/login">Sign in</Link>
          <Link className="welcome-primary" to="/register">Get started free</Link>
          <button className="welcome-toggle" ref={toggle} aria-label="Menu" aria-expanded={open}
            aria-controls="welcome-menu" onClick={() => setOpen(!open)}>
            <MenuIcon size={22} aria-hidden="true" />
          </button>
        </div>
        <nav id="welcome-menu" aria-label="Main" data-open={open}>
          {links.map(([id, label]) => (
            <a key={id} aria-current={active === id ? "location" : undefined} href={"#" + id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
