import { Link } from "react-router-dom"

export function BrandMark({ light = false }) {
  return (
    <Link className={`brand-mark${light ? " brand-mark--light" : ""}`} to="/" aria-label="Yashraj Events home">
      <span className="brand-mark__symbol" aria-hidden="true">
        <img src="/images/yr-monogram.png" alt="" width="557" height="389" />
      </span>
      <span className="brand-mark__type">
        <span className="brand-mark__name">Yashraj Events</span>
        <span className="brand-mark__subline">Event Management</span>
      </span>
    </Link>
  )
}
