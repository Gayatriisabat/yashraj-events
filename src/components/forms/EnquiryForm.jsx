import { useId, useRef, useState, useSyncExternalStore } from "react"
import { ArrowUpRight, Check, X } from "lucide-react"
import { SITE } from "../../data/site"
import { MultiDateCalendar } from "./MultiDateCalendar"

const eventTypes = ["Wedding", "Reception", "Birthday", "Private Party", "College Event", "Destination Event", "Photography & Videography", "Other"]

const SENT_KEY = "yashraj-enquiry-sent"
const SENT_EVENT = "yashraj-enquiry-sent-change"

function subscribeToSent(callback) {
  window.addEventListener(SENT_EVENT, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(SENT_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

function readSent() {
  try {
    return window.sessionStorage.getItem(SENT_KEY) === "true"
  } catch {
    return false
  }
}

function markSent() {
  try {
    window.sessionStorage.setItem(SENT_KEY, "true")
  } catch {
    // Storage can be unavailable in private modes; the in-page event still disables open forms.
  }
  window.dispatchEvent(new Event(SENT_EVENT))
}

export function EnquiryForm({ enquiryFor = "", defaultEventType = "", formId = "enquiry", headingId }) {
  const uid = useId()
  const fieldId = (name) => `${uid}-${name}`
  const confirmRef = useRef(null)
  const sentInMemory = useRef(false)
  const sent = useSyncExternalStore(subscribeToSent, () => readSent() || sentInMemory.current, () => false)
  const [values, setValues] = useState({ name: "", phone: "", email: "", eventType: defaultEventType, location: "", guests: "", budget: "", details: "" })
  const [dates, setDates] = useState([])
  const [feedback, setFeedback] = useState(null)

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }))
    if (feedback) setFeedback(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (sent) return
    const phoneIsValid = /^[+]?\d[\d\s()-]{7,18}$/.test(values.phone.trim())
    const emailIsValid = !values.email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())

    if (!values.name.trim() || !values.eventType || !phoneIsValid || !emailIsValid) {
      setFeedback({ type: "error", text: "Please enter your name, a valid phone number and event type. If you add an email, please check it is valid." })
      return
    }
    if (!dates.length) {
      setFeedback({ type: "error", text: "Please select at least one preferred date." })
      return
    }
    if (values.guests && (!Number.isInteger(Number(values.guests)) || Number(values.guests) < 1)) {
      setFeedback({ type: "error", text: "Guest count must be a whole number greater than zero." })
      return
    }

    const details = [
      ["Enquiring about", enquiryFor], ["Name", values.name], ["Phone", values.phone], ["Email", values.email],
      ["Event type", values.eventType], ["Preferred dates", dates.join(", ")], ["Preferred location", values.location],
      ["Guests", values.guests], ["Estimated budget", values.budget], ["Additional details", values.details],
    ].filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`).join("\n")
    const subject = enquiryFor ? `Enquiry about ${enquiryFor}` : "Event enquiry"
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hello ${SITE.brand},\n\n${details}`)}`
    sentInMemory.current = true
    markSent()
    setFeedback(null)
    confirmRef.current?.showModal()
  }

  return (
    <form className="enquiry-form" id={formId} onSubmit={handleSubmit} noValidate>
      <div className="form-intro">
        <p className="eyebrow">Start a conversation</p>
        <h2 id={headingId}>Tell us what<br /><em>you imagine.</em></h2>
        <p>Share a few details and we will take it from there.</p>
      </div>
      <div className="form-grid">
        <label className="form-field" htmlFor={fieldId("name")}><span>Full name <b>*</b></span><input id={fieldId("name")} name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={update("name")} required /></label>
        <label className="form-field" htmlFor={fieldId("phone")}><span>Phone number <b>*</b></span><input id={fieldId("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 00000 00000" value={values.phone} onChange={update("phone")} required /></label>
        <label className="form-field" htmlFor={fieldId("email")}><span>Email address (optional)</span><input id={fieldId("email")} name="email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={update("email")} /></label>
        <label className="form-field" htmlFor={fieldId("event-type")}><span>Event type <b>*</b></span><select id={fieldId("event-type")} name="eventType" value={values.eventType} onChange={update("eventType")} required><option value="" disabled>Select an occasion</option>{eventTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
        <MultiDateCalendar selected={dates} onChange={(nextDates) => { setDates(nextDates); if (feedback) setFeedback(null) }} />
        <label className="form-field" htmlFor={fieldId("location")}><span>Preferred location</span><select id={fieldId("location")} name="location" value={values.location} onChange={update("location")}><option value="">Choose a location</option>{SITE.locations.map((location) => <option key={location} value={location}>{location}</option>)}</select></label>
        <label className="form-field" htmlFor={fieldId("guests")}><span>Number of guests</span><input id={fieldId("guests")} name="guests" type="number" min="1" inputMode="numeric" placeholder="Approximate count" value={values.guests} onChange={update("guests")} /></label>
        <label className="form-field form-field--wide" htmlFor={fieldId("budget")}><span>Estimated budget</span><input id={fieldId("budget")} name="budget" placeholder="Optional, in INR" value={values.budget} onChange={update("budget")} /></label>
        <label className="form-field form-field--wide" htmlFor={fieldId("details")}><span>Additional details</span><textarea id={fieldId("details")} name="details" rows="4" placeholder="A little about your vision, venue or plans so far..." value={values.details} onChange={update("details")} /></label>
      </div>
      {feedback && <p className={`form-feedback form-feedback--${feedback.type}`} role="status">{feedback.text}</p>}
      <div className="form-actions">
        <button className="button button--dark" type="submit" disabled={sent} aria-disabled={sent}>
          {sent ? <>Enquiry sent <Check size={16} aria-hidden="true" /></> : <>Prepare email enquiry <ArrowUpRight size={16} aria-hidden="true" /></>}
        </button>
        <p>{sent ? "Thank you. We have your enquiry for this session and will be in touch soon." : "Your email app will open so you can review and send your enquiry."}</p>
      </div>
      <dialog ref={confirmRef} className="enquiry-confirm" aria-labelledby={fieldId("confirm-title")} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        <div className="enquiry-confirm__panel">
          <button type="button" className="enquiry-confirm__close" aria-label="Close confirmation" onClick={() => confirmRef.current?.close()}><X size={16} aria-hidden="true" /></button>
          <span className="enquiry-confirm__icon" aria-hidden="true"><Check size={22} /></span>
          <h3 id={fieldId("confirm-title")}>Thank you, {values.name.trim().split(" ")[0] || "friend"}.</h3>
          <p>Your enquiry is ready in your email app. Once you hit send, our team will get back to you shortly.</p>
          <button type="button" className="button button--dark" onClick={() => confirmRef.current?.close()}>Done</button>
        </div>
      </dialog>
    </form>
  )
}
