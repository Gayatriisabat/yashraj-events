import { ResponsiveImage } from "../common/ResponsiveImage"
import { ENQUIRY_INSPIRATION } from "../../data/enquiry-inspiration"

export function EnquiryInspiration() {
  return (
    <section className="enquiry-inspiration" aria-labelledby="enquiry-inspiration-title">
      <div className="container">
        <p className="eyebrow">Ideas for your celebration</p>
        <h2 id="enquiry-inspiration-title">A little <em>inspiration.</em></h2>
        <p className="enquiry-inspiration__intro">From intimate ceremonies to unforgettable entrances, explore details that could inspire your celebration.</p>
        <div className="enquiry-inspiration__grid">
          {ENQUIRY_INSPIRATION.map((image) => (
            <figure key={image.src}>
              <ResponsiveImage src={image.src} alt={image.alt} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
