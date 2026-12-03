import { ArrowUpRight } from "lucide-react"
import { Link } from "react-router-dom"
import { SERVICES } from "../../data/services"
import { Reveal } from "../common/Reveal"
import { SectionHeading } from "../common/SectionHeading"
import { ResponsiveImage } from "../common/ResponsiveImage"

export function ServicesOverview() {
  return (
    <section className="section services-overview" id="services-overview">
      <div className="container">
        <div className="section-head-row">
          <SectionHeading eyebrow="What we do" title="Celebrations, thoughtfully curated." description="From the first sketch to the final toast, we bring every moving part together with care." />
          <Link className="text-link section-head-row__link" to="/services">Discover our services <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="service-grid">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.04}>
              <Link className="service-card" to={`/services#${service.slug}`}>
                <div className="service-card__image">
                  <ResponsiveImage src={service.image} alt={service.imageAlt} />
                  <span className="service-card__number">0{index + 1}</span>
                </div>
                <div className="service-card__body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="text-link">Explore more <ArrowUpRight size={15} aria-hidden="true" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
