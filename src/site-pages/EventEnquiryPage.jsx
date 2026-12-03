import { ArrowLeft, ArrowUpRight, Mail, Phone } from "lucide-react"
import { Link, useParams } from "react-router-dom"
import { EnquiryForm } from "../components/forms/EnquiryForm"
import { EnquiryInspiration } from "../components/forms/EnquiryInspiration"
import { PageMeta } from "../components/common/PageMeta"
import { EVENTS } from "../data/events"
import { SERVICES } from "../data/services"
import { SITE } from "../data/site"

export function EventEnquiryPage() {
  const { kind, slug } = useParams()
  const isEvent = kind === "event"
  const item = (isEvent ? EVENTS : kind === "service" ? SERVICES : []).find((entry) => entry.slug === slug)

  if (!item) {
    return <section className="not-found container"><p className="eyebrow">Enquiry not found</p><h1>Let&apos;s find your celebration.</h1><Link className="button button--dark" to="/our-events">Browse our events <ArrowLeft size={16} aria-hidden="true" /></Link></section>
  }

  const defaultEventType = isEvent && item.filter === "receptions" ? "Reception" : isEvent && item.filter === "celebrations" ? "Other" : "Wedding"

  return (
    <>
      <PageMeta title={`Enquire about ${item.title}`} description={`Enquire with Yashraj Events about ${item.title}.`} />
      <section className="enquiry-page">
        <div className="container enquiry-page__layout">
          <div className="enquiry-page__intro">
            <Link className="enquiry-page__back" to={isEvent ? `/events/${slug}` : `/services#${slug}`}><ArrowLeft size={15} aria-hidden="true" /> Back to {isEvent ? "the event" : "services"}</Link>
            <p className="eyebrow">Let&apos;s make it memorable</p>
            <h1>Let&apos;s talk about <em>{item.title}.</em></h1>
            <p>Every celebration begins with a conversation. Share your plans and the dates you have in mind, and we&apos;ll take it from there.</p>
            <div className="enquiry-page__contact">
              <span>Prefer to reach out directly?</span>
              <a href={`tel:${SITE.phoneLink}`}><Phone size={15} aria-hidden="true" /> {SITE.phoneDisplay}</a>
              <a href={`mailto:${SITE.email}`}><Mail size={15} aria-hidden="true" /> {SITE.email} <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="contact-form-wrap"><EnquiryForm key={`${kind}-${slug}`} enquiryFor={item.title} defaultEventType={defaultEventType} /></div>
        </div>
      </section>
      <EnquiryInspiration />
    </>
  )
}
