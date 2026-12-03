import { ArrowUpRight } from "lucide-react"
import { SITE } from "../../data/site"

export function InstagramSection() {
  return (
    <section className="instagram-section section--tight" aria-labelledby="social-title">
      <div className="container instagram-head">
        <div><p className="eyebrow">A little more of us</p><h2 id="social-title">Find us on<br /><em>WedMeGood.</em></h2></div>
        <a className="instagram-follow" href={SITE.wedMeGoodUrl} target="_blank" rel="noreferrer"><span><strong>Yashraj Events</strong><small>Explore our WedMeGood profile</small></span><ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  )
}
