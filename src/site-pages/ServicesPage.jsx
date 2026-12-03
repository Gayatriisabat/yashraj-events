import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/common/PageMeta"
import { ResponsiveImage } from "../components/common/ResponsiveImage"
import { Reveal } from "../components/common/Reveal"
import { SectionHeading } from "../components/common/SectionHeading"
import { SERVICES } from "../data/services"

export function ServicesPage() {
  return (
    <>
      <PageMeta title="Wedding Planning Services" description="Discover Yashraj Events' wedding planning, design, vendor management, hospitality and destination wedding services." />
      <section className="page-intro page-intro--center">
        <div className="container">
          <p className="eyebrow">What we bring together</p>
          <h1>Celebrations,<br /><em>thoughtfully curated.</em></h1>
          <p>From pre-wedding planning to post-wedding details, we bring every part of your celebration together with care.</p>
          <a className="page-intro__scroll" href="#wedding-planning">Explore the services <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="services-list-section">
        <div className="container services-list">
          {SERVICES.map((service, index) => (
            <Reveal key={service.slug}>
              <article className={`service-detail${index % 2 ? " service-detail--reverse" : ""}`} id={service.slug}>
                <div className="service-detail__image">
                  <ResponsiveImage src={service.image} alt={service.imageAlt} />
                  <span>{String(index + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</span>
                </div>
                <div className="service-detail__copy">
                  <p className="eyebrow">{service.shortTitle}</p>
                  <h2>{service.title}<em>.</em></h2>
                  <p className="service-detail__lead">{service.description}</p>
                  <ul>
                    {service.offerings.map((offering) => <li key={offering}><Check size={15} aria-hidden="true" />{offering}</li>)}
                  </ul>
                  <Link className="text-link" to={`/enquire/service/${service.slug}`}>Enquire about {service.shortTitle.toLowerCase()} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="service-coverage">
        <div className="container service-coverage__inner">
          <Reveal>
            <SectionHeading eyebrow="Where we work" title="Rooted in the west, ready to travel." description="Based in Pune, we have curated weddings in Pune, Lonavala, Mumbai, Mahabaleshwar, Dapoli, Ratnagiri and Kolhapur—and we would love to celebrate in more cities." light />
          </Reveal>
          <Reveal className="service-coverage__right" delay={0.1}>
            <p>Have a place in mind? Tell us where your story is taking you.</p>
            <Link className="button button--light" to="/contact">Plan an event <ArrowRight size={16} aria-hidden="true" /></Link>
          </Reveal>
        </div>
      </section>

      <div className="simple-cta simple-cta--small">
        <div className="container simple-cta__inner">
          <p className="eyebrow">Let&apos;s start with a conversation</p>
          <h2>We&apos;ll make space<br /><em>for your ideas.</em></h2>
          <Link className="button button--dark" to="/contact">Tell us about it <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </>
  )
}
