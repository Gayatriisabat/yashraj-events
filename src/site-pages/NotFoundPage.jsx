import { ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/common/PageMeta"

export function NotFoundPage() {
  return (
    <section className="not-found container">
      <PageMeta title="Page not found" description="The page you are looking for could not be found." />
      <p className="eyebrow">404 · Page not found</p>
      <h1>This page took<br /><em>a different turn.</em></h1>
      <Link className="button button--dark" to="/"><ArrowLeft size={16} aria-hidden="true" />Return home</Link>
    </section>
  )
}
