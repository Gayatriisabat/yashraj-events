import { Route, Routes } from "react-router-dom"
import { SiteLayout } from "./components/common/SiteLayout"
import { AboutPage } from "./site-pages/AboutPage"
import { ContactPage } from "./site-pages/ContactPage"
import { EventDetailsPage } from "./site-pages/EventDetailsPage"
import { EventEnquiryPage } from "./site-pages/EventEnquiryPage"
import { HomePage } from "./site-pages/HomePage"
import { NotFoundPage } from "./site-pages/NotFoundPage"
import { PortfolioPage } from "./site-pages/PortfolioPage"
import { ServicesPage } from "./site-pages/ServicesPage"

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/our-events" element={<PortfolioPage />} />
        <Route path="/events/:slug" element={<EventDetailsPage />} />
        <Route path="/enquire/:kind/:slug" element={<EventEnquiryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
