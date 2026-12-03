import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { FeaturedEvents } from "../components/home/FeaturedEvents"
import { HeroSection } from "../components/home/HeroSection"
import { InstagramSection } from "../components/home/InstagramSection"
import { ServicesOverview } from "../components/home/ServicesOverview"
import { PageMeta } from "../components/common/PageMeta"
import { ResponsiveImage } from "../components/common/ResponsiveImage"
import { Reveal } from "../components/common/Reveal"
import { SectionHeading } from "../components/common/SectionHeading"
import { EVENTS } from "../data/events"

const principles = [
  "A concept shaped around your story",
  "Creative décor and considered styling",
  "Calm, end-to-end event coordination",
  "Based in Pune, ready to travel across destinations",
]

export function HomePage() {
  return (
    <>
      <PageMeta title="Personalised Wedding Planning in Pune" description="Yashraj Events creates personalised, stress-free weddings in Pune and destinations across Maharashtra." />
      <HeroSection />

      <section className="section intro-section" id="our-approach">
        <div className="container intro-grid">
          <Reveal className="intro-photo-wrap">
            <ResponsiveImage src={EVENTS[4].cover.src} alt={EVENTS[4].cover.alt} style={{ objectPosition: EVENTS[4].cover.position }} />
            <span className="photo-caption">Tradition, thoughtfully reimagined</span>
          </Reveal>
          <Reveal className="intro-copy" delay={0.1}>
            <p className="eyebrow">Yashraj Events · Pune</p>
            <h2>More than events.<br /><em>We create experiences.</em></h2>
            <p className="intro-copy__lead">Based in Pune, Yashraj Events specialises in designing and executing personalised, stress-free weddings.</p>
            <p>We bring together creative concepts, meticulous planning, vendor management and seamless coordination to create unforgettable celebrations. From Pune to destinations across Maharashtra, we have managed weddings and events with care and success.</p>
            <Link className="text-link" to="/about">Get to know us <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      <section className="stats-strip" aria-label="Yashraj Events at a glance">
        <div className="container stats-strip__inner">
          <div><strong>Pune</strong><small>Our home base</small></div>
          <div><strong>7</strong><small>Cities and destinations</small></div>
          <div><strong>9</strong><small>Wedding services</small></div>
          <p>Personalised weddings, thoughtfully brought to life.</p>
        </div>
      </section>

      <ServicesOverview />
      <FeaturedEvents />

      <section className="section why-section">
        <div className="container why-grid">
          <Reveal className="why-heading">
            <p className="eyebrow">The details make the difference</p>
            <h2>Every detail<br /><em>matters.</em></h2>
            <p>Good planning is felt in the ease of the day. We bring structure to the moving parts, and care to the moments in between.</p>
            <Link className="text-link" to="/services">How we can help <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </Reveal>
          <Reveal className="why-list" delay={0.1}>
            <span className="why-list__number">01 — 04</span>
            {principles.map((principle) => (
              <div className="why-list__item" key={principle}><Check size={16} aria-hidden="true" /><span>{principle}</span></div>
            ))}
            <p className="why-list__note">From the first idea to the final farewell.</p>
          </Reveal>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container testimonials-grid">
          <Reveal>
            <SectionHeading eyebrow="Client notes" title="Words that mean everything." description="The best measure of our work is how a celebration feels to the people at its heart." />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="testimonial-placeholder">
              <span className="testimonial-placeholder__mark" aria-hidden="true">“</span>
              <p>Reserved for a real story, shared with permission.</p>
              <small>Client testimonial placeholder — replace with an approved review.</small>
            </div>
          </Reveal>
        </div>
      </section>

      <InstagramSection />

      <section className="final-cta">
        <div className="final-cta__image" aria-hidden="true"><ResponsiveImage src={EVENTS[2].cover.src} alt="" /></div>
        <div className="final-cta__overlay" />
        <div className="container final-cta__content">
          <p className="eyebrow">Your story starts here</p>
          <h2>Let&apos;s make your next<br /><em>celebration extraordinary.</em></h2>
          <p>Tell us your vision. We&apos;ll take care of the details.</p>
          <Link className="button button--light" to="/contact">Start planning your event <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="final-cta__secondary" to="/our-events">Explore the portfolio <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
