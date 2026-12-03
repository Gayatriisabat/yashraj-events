import { useMemo, useState } from "react"
import { PageMeta } from "../components/common/PageMeta"
import { Reveal } from "../components/common/Reveal"
import { EventCard } from "../components/portfolio/EventCard"
import { EVENTS } from "../data/events"

const filters = [
  { label: "All work", value: "all" },
  { label: "Weddings", value: "weddings" },
  { label: "Celebrations", value: "celebrations" },
  { label: "Styling", value: "styling" },
  { label: "Receptions", value: "receptions" },
]

export function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all")
  const visibleEvents = useMemo(() => activeFilter === "all" ? EVENTS : EVENTS.filter((event) => event.filter === activeFilter), [activeFilter])

  return (
    <>
      <PageMeta title="Our Events & Portfolio" description="Explore wedding, reception and celebration styling by Yashraj Events." />
      <section className="portfolio-intro">
        <div className="container portfolio-intro__grid">
          <div>
            <p className="eyebrow">A portfolio of feeling</p>
            <h1>Events with<br /><em>their own point of view.</em></h1>
          </div>
          <p>From flower-filled ceremonies to joyful, colour-filled gatherings, every collection begins with a different idea—and a shared attention to detail.</p>
        </div>
      </section>
      <section className="portfolio-section">
        <div className="container">
          <div className="portfolio-filter" role="group" aria-label="Filter event collections">
            {filters.map((filter) => <button key={filter.value} type="button" className={activeFilter === filter.value ? "portfolio-filter__button is-active" : "portfolio-filter__button"} onClick={() => setActiveFilter(filter.value)} aria-pressed={activeFilter === filter.value}>{filter.label}<span>{filter.value === "all" ? EVENTS.length : EVENTS.filter((event) => event.filter === filter.value).length}</span></button>)}
          </div>
          <div className="portfolio-grid" aria-live="polite">
            {visibleEvents.map((event, index) => <Reveal key={event.slug} delay={(index % 3) * 0.05}><EventCard event={event} className={`event-card--portfolio event-card--portfolio-${index % 3}`} /></Reveal>)}
          </div>
          <div className="portfolio-note"><span>Stories in progress</span><p>More celebrations are being gathered for this collection.</p></div>
        </div>
      </section>
    </>
  )
}
