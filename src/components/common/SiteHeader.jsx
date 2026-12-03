import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { BrandMark } from "./BrandMark"

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our Events", to: "/our-events" },
  { label: "Contact", to: "/contact" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === "/"

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 28)
    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    return () => window.removeEventListener("scroll", updateScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  const headerClass = isHome && !scrolled && !menuOpen ? "site-header site-header--overlay" : "site-header site-header--solid"

  return (
    <header className={headerClass}>
      <div className="nav-shell">
        <BrandMark light={isHome && !scrolled && !menuOpen} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => isActive ? "nav-link nav-link--active" : "nav-link"}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link className="header-cta" to="/contact">
          <span>Plan your event</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {navigation.map((item, index) => (
              <motion.div key={item.to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.04 }}>
                <NavLink to={item.to} end={item.to === "/"} className={({ isActive }) => isActive ? "mobile-nav__link mobile-nav__link--active" : "mobile-nav__link"}>
                  {item.label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </NavLink>
              </motion.div>
            ))}
            <Link className="button button--dark mobile-nav__cta" to="/contact">Plan your event</Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
