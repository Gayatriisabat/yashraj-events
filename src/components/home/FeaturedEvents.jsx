import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { FEATURED_EVENTS } from "../../data/events"
import { Reveal } from "../common/Reveal"
import { SectionHeading } from "../common/SectionHeading"
import { EventCard } from "../portfolio/EventCard"

export function FeaturedEvents() {
  return (
    <section className="section featured-section" id="featured-events">
      <div className="container">
        <div className="section-head-row">
          <SectionHeading eyebrow="Selected stories" title="A glimpse into our world." description="A few celebrations, each with its own setting, spirit and story to tell." />
          <Link className="text-link section-head-row__link" to="/our-events">View all events <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="featured-grid">
          {FEATURED_EVENTS.map((event, index) => (
            <Reveal key={event.slug} delay={index * 0.05}>
              <EventCard event={event} className="event-card--featured" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
