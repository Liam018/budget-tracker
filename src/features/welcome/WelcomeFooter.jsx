import { ArrowUp } from "lucide-react"
import { Link } from "react-router-dom"
import kuriLogo from "../../assets/kuri-logo-2.png"
import styles from "./WelcomeFooter.module.css"

export function WelcomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          <div>
            <div className={styles.brand}>
              <img src={kuriLogo} alt="" width="36" height="36" />
              Kuri
            </div>
            <p className={styles.tagline}>Know your money. Own your choices.</p>
          </div>

          <nav className={styles.navigation} aria-label="Footer">
            <div className={styles.links}>
              <a href="#ro-vault">Meet Kuri</a>
              <a href="#demo">Live demo</a>
              <a href="#comparison">Why Kuri</a>
            </div>
            <div className={styles.links}>
              <Link to="/login">Sign in</Link>
              <Link to="/register" className={styles.signup}>Get started free</Link>
            </div>
          </nav>
        </div>

        <div className={styles.bottom}>
          <small>© {new Date().getFullYear()} Kuri</small>
          <a href="#hero">
            Back to top
            <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
