import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { ResponsiveImage } from "../common/ResponsiveImage"

export function EventCard({ event, className = "" }) {
  return (
    <Link className={`event-card ${className}`} to={`/events/${event.slug}`} aria-label={`View ${event.title} event gallery`}>
      <div className="event-card__image-wrap">
        <ResponsiveImage src={event.cover.src} alt={event.cover.alt} style={{ objectPosition: event.cover.position }} />
        <span className="event-card__open" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </div>
      <div className="event-card__caption">
        <span className="event-card__meta"><span>{event.number}</span><span>{event.category}</span></span>
        <h3>{event.title}</h3>
        <span className="event-card__palette">{event.palette}</span>
      </div>
    </Link>
  )
}
