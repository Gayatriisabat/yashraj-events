import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { PageMeta } from "../components/common/PageMeta"
import { ResponsiveImage } from "../components/common/ResponsiveImage"
import { Reveal } from "../components/common/Reveal"
import { SectionHeading } from "../components/common/SectionHeading"
import { EventGallery } from "../components/portfolio/EventGallery"
import { EventCard } from "../components/portfolio/EventCard"
import { EVENTS } from "../data/events"

export function EventDetailsPage() {
  const { slug } = useParams()
  const event = EVENTS.find((item) => item.slug === slug)

  if (!event) {
    return (
      <section className="not-found container">
        <p className="eyebrow">Collection not found</p>
        <h1>Let&apos;s find another story.</h1>
        <Link className="button button--dark" to="/our-events">Back to our events <ArrowLeft size={16} aria-hidden="true" /></Link>
      </section>
    )
  }

  const related = EVENTS.filter((item) => item.slug !== event.slug).slice(0, 3)

  return (
    <>
      <PageMeta title={event.title} description={event.description} />
      <section className="event-hero">
        <ResponsiveImage className="event-hero__image" src={event.cover.src} alt={event.cover.alt} style={{ objectPosition: event.cover.position }} preload />
        <div className="event-hero__veil" />
        <div className="container event-hero__content">
          <Link to="/our-events" className="event-back"><ArrowLeft size={15} aria-hidden="true" />All events</Link>
          <p className="eyebrow">{event.number} / {event.category}</p>
          <h1>{event.title}<em>.</em></h1>
          <p>{event.palette}</p>
        </div>
      </section>

      <section className="event-story section--tight">
        <div className="container event-story__inner">
          <p className="eyebrow">The inspiration</p>
          <p className="event-story__description">{event.description}</p>
          <span className="event-story__palette">A palette of {event.palette.toLowerCase()}</span>
        </div>
      </section>

      <section className="section event-gallery-section">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading eyebrow="A closer look" title="Details, in their own light." description="Explore similar ideas and select a photograph to open the full-screen gallery." />
            <span className="gallery-count">{String(event.images.length).padStart(2, "0")} photographs</span>
          </div>
          <EventGallery event={event} />
        </div>
      </section>

      <section className="event-enquiry-band">
        <div className="container event-enquiry-band__inner">
          <div><p className="eyebrow">Inspired by this celebration?</p><h2>Let&apos;s create a day<br /><em>that feels like yours.</em></h2></div>
          <Link className="button button--light" to={`/enquire/event/${event.slug}`}>Enquire about a similar event <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section related-section">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading eyebrow="Keep exploring" title="More event stories." />
            <Link className="text-link" to="/our-events">All collections <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="related-grid">{related.map((item, index) => <Reveal key={item.slug} delay={index * 0.05}><EventCard event={item} /></Reveal>)}</div>
        </div>
      </section>
    </>
  )
}
