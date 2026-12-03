import { useId, useRef, useState, useSyncExternalStore } from "react"
import { ArrowUpRight, Check, X } from "lucide-react"
import { SITE } from "../../data/site"
import { MultiDateCalendar } from "./MultiDateCalendar"
import axios from 'axios';
const eventTypes = ["Wedding", "Reception", "Birthday", "Private Party", "College Event", "Destination Event", "Photography & Videography", "Other"]

const escapeHTML = (value) => {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

const showValue = (value) => {
  return value !== undefined &&
    value !== null &&
    String(value).trim() !== ""
      ? escapeHTML(value)
      : "Not mentioned";
};

const generateEmailHTML = (values, dates, enquiryFor) => {

  const budget = values.budget.trim()
    ? Number.isFinite(Number(values.budget))
      ? `₹${Number(values.budget).toLocaleString("en-IN")}`
      : showValue(values.budget)
    : "Not mentioned";

  const preferredDates = dates.length
    ? dates.map(date => showValue(date)).join("<br>")
    : "Not mentioned";

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>

  <body style="margin:0;padding:25px;background:#f3f0e9;font-family:Arial,sans-serif;color:#25231f;">

    <table width="100%" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td align="center">

          <table width="100%" cellpadding="0" cellspacing="0" border="0"
            style="max-width:650px;background:#ffffff;border-radius:10px;overflow:hidden;">

            <!-- HEADER -->
            <tr>
              <td style="background:#24221e;padding:35px;text-align:center;">
                <h1 style="margin:0;color:#c5a46d;font-family:Georgia,serif;letter-spacing:2px;">
                  YASHRAJ EVENTS
                </h1>
                <p style="color:#e8dfd0;font-size:12px;letter-spacing:2px;">
                  CREATING UNFORGETTABLE MEMORIES
                </p>
              </td>
            </tr>

            <!-- INTRO -->
            <tr>
              <td style="padding:30px;">
                <p style="color:#ad8b53;font-size:12px;letter-spacing:2px;font-weight:bold;">
                  NEW EVENT ENQUIRY
                </p>

                <h2 style="font-family:Georgia,serif;font-size:28px;font-weight:normal;">
                  A New Celebration Awaits!
                </h2>

                <p style="color:#777;line-height:1.7;font-size:14px;">
                  You have received a new enquiry through your Yashraj Events website.
                  Please find the customer's requirements below.
                </p>

                <p style="font-size:14px;">
                  <b>Enquiry For:</b> ${showValue(enquiryFor)}
                </p>
              </td>
            </tr>

            <!-- CUSTOMER DETAILS -->
            <tr>
              <td style="padding:0 30px 25px;">

                <h3 style="color:#ad8b53;font-size:13px;letter-spacing:1.5px;border-bottom:1px solid #eee;padding-bottom:12px;">
                  CUSTOMER INFORMATION
                </h3>

                <table width="100%" cellpadding="9" cellspacing="0">
                  <tr>
                    <td style="color:#888;font-size:14px;">Full Name</td>
                    <td align="right" style="font-size:14px;font-weight:bold;">
                      ${showValue(values.name)}
                    </td>
                  </tr>

                  <tr>
                    <td style="color:#888;font-size:14px;">Phone Number</td>
                    <td align="right" style="font-size:14px;">
                      ${showValue(values.phone)}
                    </td>
                  </tr>

                  <tr>
                    <td style="color:#888;font-size:14px;">Email Address</td>
                    <td align="right" style="font-size:14px;">
                      ${showValue(values.email)}
                    </td>
                  </tr>
                </table>

              </td>
            </tr>

            <!-- EVENT REQUIREMENTS -->
            <tr>
              <td style="padding:25px 30px;background:#faf9f6;">

                <h3 style="color:#ad8b53;font-size:13px;letter-spacing:1.5px;border-bottom:1px solid #eee;padding-bottom:12px;">
                  EVENT REQUIREMENTS
                </h3>

                <table width="100%" cellpadding="9" cellspacing="0">
                  <tr>
                    <td style="color:#888;font-size:14px;">Event Type</td>
                    <td align="right" style="font-size:14px;font-weight:bold;">
                      ${showValue(values.eventType)}
                    </td>
                  </tr>

                  <tr>
                    <td style="color:#888;font-size:14px;">Preferred Dates</td>
                    <td align="right" style="font-size:14px;line-height:1.8;">
                      ${preferredDates}
                    </td>
                  </tr>

                  <tr>
                    <td style="color:#888;font-size:14px;">Preferred Location</td>
                    <td align="right" style="font-size:14px;">
                      ${showValue(values.location)}
                    </td>
                  </tr>

                  <tr>
                    <td style="color:#888;font-size:14px;">Number of Guests</td>
                    <td align="right" style="font-size:14px;">
                      ${showValue(values.guests)}
                    </td>
                  </tr>

                  <tr>
                    <td style="color:#888;font-size:14px;">Estimated Budget</td>
                    <td align="right" style="font-size:14px;font-weight:bold;color:#ad8b53;">
                      ${budget}
                    </td>
                  </tr>
                </table>

              </td>
            </tr>

            <!-- ADDITIONAL DETAILS -->
            <tr>
              <td style="padding:25px 30px;">

                <h3 style="color:#ad8b53;font-size:13px;letter-spacing:1.5px;">
                  ADDITIONAL DETAILS
                </h3>

                <div style="background:#faf9f6;padding:18px;border-left:3px solid #b99a65;font-size:14px;line-height:1.8;white-space:pre-wrap;overflow-wrap:anywhere;">
                  ${showValue(values.details)}
                </div>

              </td>
            </tr>

            <!-- FOOTER MESSAGE -->
            <tr>
              <td style="padding:10px 30px 30px;">

                <div style="background:#24221e;padding:22px;text-align:center;">
                  <h3 style="color:#c5a46d;font-family:Georgia,serif;font-weight:normal;">
                    Ready to Make It Special?
                  </h3>

                  <p style="color:#e8dfd0;font-size:13px;line-height:1.7;">
                    Please contact the customer to discuss their requirements
                    and help them plan their special occasion.
                  </p>
                </div>

              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="background:#f3f0e9;padding:22px;text-align:center;">
                <p style="color:#ad8b53;font-family:Georgia,serif;font-size:19px;">
                  Yashraj Events
                </p>

                <p style="color:#888;font-size:11px;">
                  This is an automated enquiry notification from your website.
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
};

export function EnquiryForm({ enquiryFor = "Following Event", defaultEventType = "", formId = "enquiry", headingId }) {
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
 
 
const handleSubmit = async (event) => {
  event.preventDefault();

  const phoneIsValid = /^[+]?\d[\d\s()-]{7,18}$/.test(values.phone.trim());

  const emailIsValid =
    !values.email.trim() ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim());

  if (
    !values.name.trim() ||
    !values.eventType ||
    !phoneIsValid ||
    !emailIsValid
  ) {
    setFeedback({
      type: "error",
      text: "Please enter your name, a valid phone number and event type. If you add an email, please check it is valid."
    });
    return;
  }

  if (!dates.length) {
    setFeedback({
      type: "error",
      text: "Please select at least one preferred date."
    });
    return;
  }

  if (
    values.guests &&
    (!Number.isInteger(Number(values.guests)) ||
      Number(values.guests) < 1)
  ) {
    setFeedback({
      type: "error",
      text: "Guest count must be a whole number greater than zero."
    });
    return;
  }

  try {
    setFeedback({
      type: "notice",
      text: "Sending your enquiry..."
    });

    // Generate HTML using frontend form values
    const emailHTML = generateEmailHTML(
      values,
      dates,
      enquiryFor
    );

    // Send HTML and original form data to backend
    const response = await axios.post(
      "http://localhost:5000/send-mail",
      {
        values,
        dates,
        enquiryFor,
        emailHTML
      }
    );

    setFeedback({
      type: "notice",
      text: response.data.message || "Your enquiry has been submitted successfully!"
    });

  } catch (error) {
    console.error("Email sending error:", error);

    setFeedback({
      type: "error",
      text: error.response?.data?.message || "Unable to send your enquiry. Please try again."
    });
  }
};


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
      <div className="form-actions"><button className="button button--dark" type="submit" >Prepare email enquiry <ArrowUpRight size={16} aria-hidden="true" /></button><p>Your email app will open so you can review and send your enquiry.</p></div>
    </form>
  )
}
