import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react"
import { Link } from "react-router-dom"
import { SITE } from "../../data/site"
import { BrandMark } from "./BrandMark"

const footerLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our Events", to: "/our-events" },
  { label: "Contact", to: "/contact" },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <BrandMark light />
            <p className="footer-intro">Thoughtful planning, expressive design and considered details for celebrations that feel like you.</p>
            <a className="footer-social-link" href={SITE.wedMeGoodUrl} target="_blank" rel="noreferrer"><span>Find us on WedMeGood</span><ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <div className="footer-link-column"><p className="footer-label">Explore</p><div className="footer-links">{footerLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div></div>
          <div className="footer-link-column"><p className="footer-label">Celebrations</p><div className="footer-links"><Link to="/services#wedding-planning">Wedding planning</Link><Link to="/services#design-decor">Design & decor</Link><Link to="/services#guest-hospitality">Guest & hospitality</Link><Link to="/services#destination-events">Destination weddings</Link></div></div>
          <div className="footer-contact-column">
            <p className="footer-label">Get in touch</p>
            <a className="footer-contact-link" href={`tel:${SITE.phoneLink}`}><Phone size={15} aria-hidden="true" />{SITE.phoneDisplay}</a>
            <a className="footer-contact-link" href={`mailto:${SITE.email}`}><Mail size={15} aria-hidden="true" />{SITE.email}</a>
            <a className="footer-contact-link" href={SITE.mapUrl} target="_blank" rel="noreferrer"><MapPin size={15} aria-hidden="true" />{SITE.address}</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {SITE.businessName}. All rights reserved.</span><span>{SITE.tagline}</span></div>
      </div>
    </footer>
  )
}
