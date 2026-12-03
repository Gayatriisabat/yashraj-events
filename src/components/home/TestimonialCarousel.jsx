import { useEffect, useState } from "react"
import { Star } from "lucide-react"

const REVIEWS = [
  {
    name: "Sayli Shinde",
    quote:
      "Absolute magic! The Wedding Planner turned our dream wedding into a reality. From decor to logistics, everything was executed with so much grace, creativity, and precision. We couldn't have done it without them!",
    url: "https://www.wedmegood.com/profile/Yashraj-Events-26189329/reviews/716201",
  },
  {
    name: "Mangesh Shigwan",
    quote: "Everything was planned beautifully, the venue was perfect, and every detail was handled with care.",
    url: "https://www.wedmegood.com/profile/Yashraj-Events-26189329/reviews/719626",
  },
  {
    name: "Mrunal Joshi",
    quote:
      "They helped us find a beautiful venue within our budget and made our wedding truly memorable. Thank you for making our special day stress-free and unforgettable!",
    url: "https://www.wedmegood.com/profile/Yashraj-Events-26189329/reviews/719597",
  },
]

const INTERVAL_MS = 5000

export function TestimonialCarousel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % REVIEWS.length)
    }, INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <div
      className="testimonial-placeholder testimonial-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <span className="testimonial-placeholder__mark" aria-hidden="true">“</span>
      <div className="testimonial-carousel__track" aria-live={paused ? "polite" : "off"}>
        {REVIEWS.map((review, index) => {
          const isActive = index === active
          return (
            <figure
              key={review.url}
              className={`testimonial-review testimonial-carousel__slide${isActive ? " is-active" : ""}`}
              aria-hidden={!isActive}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${REVIEWS.length}`}
            >
              <blockquote>
                <p>{review.quote}</p>
              </blockquote>
              <figcaption className="testimonial-review__meta">
                <strong>{review.name}</strong>
                <span className="testimonial-review__rating">
                  <span className="testimonial-review__stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={14} fill="currentColor" strokeWidth={0} />)}
                  </span>
                  <span className="sr-only">Rated </span>5.0<span className="sr-only"> out of 5</span>
                </span>
                <a href={review.url} target="_blank" rel="noopener noreferrer" tabIndex={isActive ? 0 : -1}>
                  Reviewed on WedMeGood<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </figcaption>
            </figure>
          )
        })}
      </div>
      <div className="testimonial-carousel__dots">
        {REVIEWS.map((review, index) => (
          <button
            key={review.url}
            type="button"
            className={`testimonial-carousel__dot${index === active ? " is-active" : ""}`}
            aria-label={`Show review from ${review.name}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  )
}
