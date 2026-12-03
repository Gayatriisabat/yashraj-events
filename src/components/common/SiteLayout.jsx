import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { SiteFooter } from "./SiteFooter"
import { SiteHeader } from "./SiteHeader"
import { WhatsAppFloat } from "./WhatsAppFloat"

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export function SiteLayout() {
  return (
    <>
      <ScrollToTop />
      <SiteHeader />
      <main id="main-content"><Outlet /></main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  )
}
