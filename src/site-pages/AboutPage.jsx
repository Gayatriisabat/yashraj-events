import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/common/PageMeta"
import { ResponsiveImage } from "../components/common/ResponsiveImage"
import { Reveal } from "../components/common/Reveal"
import { SectionHeading } from "../components/common/SectionHeading"
import { EVENTS } from "../data/events"

const approach = [
  { number: "01", title: "We listen", text: "We begin with your people, your traditions and the feeling you want the day to leave behind." },
  { number: "02", title: "We imagine", text: "We turn that conversation into a thoughtful concept, with a clear point of view and details that belong." },
  { number: "03", title: "We bring it together", text: "We coordinate the people, spaces and timing so every part has room to feel effortless." },
]

export function AboutPage() {
  return (
    <>
      <PageMeta title="About Yashraj Events" description="Meet Yashraj Events, a Pune-based team creating personalised, stress-free weddings across Maharashtra." />
      <section className="page-hero page-hero--image" aria-labelledby="about-title">
        <ResponsiveImage className="page-hero__image" src={EVENTS[0].cover.src} alt={EVENTS[0].cover.alt} style={{ objectPosition: EVENTS[0].cover.position }} preload />
        <div className="page-hero__veil" />
        <div className="container page-hero__content">
          <p className="eyebrow">The people behind the planning</p>
          <h1 id="about-title">A celebration should<br /><em>feel like you.</em></h1>
          <p>We create the space for your story—and take care of the details that let you live it.</p>
        </div>
      </section>

      <section className="section story-section">
        <div className="container story-grid">
          <Reveal className="story-side-note"><span>Our story</span><i /></Reveal>
          <Reveal className="story-copy" delay={0.08}>
            <p className="eyebrow">A considered approach to celebration</p>
            <h2>Good planning makes<br /><em>room for feeling.</em></h2>
            <p className="story-copy__lead">Based in Pune, Yashraj Events brings creative concepts, meticulous planning, vendor management and seamless coordination into one thoughtful process.</p>
            <p>We believe the most memorable celebrations are not defined by how much they contain, but by how naturally each detail belongs. A welcoming arrival, a room that reveals itself, a schedule that gives people time to be together—these are the details we care about.</p>
            <p>We have successfully managed weddings, events and celebrations across Pune, Lonavala, Mumbai, Mahabaleshwar, Dapoli, Ratnagiri and Kolhapur, and look forward to creating memorable moments in more cities.</p>
          </Reveal>
          <Reveal className="story-image" delay={0.15}>
            <ResponsiveImage src={EVENTS[1].cover.src} alt={EVENTS[1].cover.alt} style={{ objectPosition: EVENTS[1].cover.position }} />
            <span className="photo-caption">Designed to feel personal</span>
          </Reveal>
        </div>
      </section>

      <section className="vision-section">
        <div className="container vision-grid">
          <Reveal className="vision-card">
            <p className="eyebrow">Our vision</p>
            <h2>To make every gathering<br /><em>feel unforgettable.</em></h2>
            <p>We want celebrations to feel generous, personal and true to the people at their centre.</p>
          </Reveal>
          <Reveal className="vision-card vision-card--alt" delay={0.12}>
            <p className="eyebrow">Our mission</p>
            <h2>Make the complex<br /><em>feel effortless.</em></h2>
            <p>We bring thoughtful planning, creative styling and steady execution together from the first idea to the last guest goodbye.</p>
          </Reveal>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading eyebrow="The way we work" title="Thoughtful by design." description="A clear process, shaped around people and carried through with care." />
            <p className="approach-aside">No two celebrations are the same. Our approach keeps the experience personal while every detail stays in view.</p>
          </div>
          <div className="approach-list">
            {approach.map((step, index) => (
              <Reveal className="approach-step" key={step.number} delay={index * 0.05}>
                <span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p><Check size={17} aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-band">
        <div className="container experience-band__inner">
          <Reveal><p className="eyebrow">Where we celebrate</p><h2>From Pune<br /><em>to wherever love takes you.</em></h2></Reveal>
          <Reveal className="experience-band__facts" delay={0.08}>
            <div><strong>Pune</strong><span>Our home base</span></div>
            <div><strong>7</strong><span>Cities and destinations</span></div>
            <div><strong>More</strong><span>Destinations welcome</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section trust-section">
        <div className="container trust-grid">
          <Reveal>
            <SectionHeading eyebrow="Why clients trust us" title="Care you can count on." description="A trusted planning partner is part creative thinker, part careful listener and always ready with a plan." />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="trust-list">
              {["One connected planning process", "Personal concepts, never one-size-fits-all", "Clear communication and thoughtful coordination", "Celebrations across Maharashtra and beyond"].map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="simple-cta">
        <div className="container simple-cta__inner">
          <p className="eyebrow">A thoughtful first step</p>
          <h2>Tell us what you&apos;re<br /><em>looking forward to.</em></h2>
          <Link className="button button--dark" to="/contact">Begin a conversation <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="text-link" to="/our-events">See what we create <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
