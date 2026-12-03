import { ArrowDown, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"
import { ResponsiveImage } from "../common/ResponsiveImage"
const heroImage = {
  src: "/images/hero-dusk-stage.png",
  alt: "Outdoor wedding stage at dusk with a pink and red floral backdrop, golden seating, swan sculptures and a patterned carpet aisle",
}

export function HeroSection() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="hero" aria-labelledby="hero-title">
      <ResponsiveImage className="hero__image" src={heroImage.src} alt={heroImage.alt} preload />
      <div className="hero__veil" />
      <div className="hero__content container">
        <motion.h1 id="hero-title" initial={reducedMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}>
          Creating moments<br />that <em>last forever.</em>
        </motion.h1>
        <motion.div className="hero__actions" initial={reducedMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.5 }}>
          <Link className="button button--light" to="/our-events">Explore our events <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="button button--text-light" to="/contact">Plan your celebration <ArrowRight size={16} aria-hidden="true" /></Link>
        </motion.div>
      </div>
      <div className="hero__foot container">
        <span>Based in Pune <i /> Celebrating across destinations</span>
        <a className="hero__scroll" href="#our-approach">Scroll to discover <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </section>
  )
}
