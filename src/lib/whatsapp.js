import { SITE } from "../data/site"

function getConfiguredNumber() {
  const number = SITE.whatsappNumber.replace(/\D/g, "")
  return number.length >= 10 && !SITE.whatsappNumber.includes("REPLACE_WITH") ? number : null
}

export function buildWhatsAppUrl(values) {
  const number = getConfiguredNumber()
  if (!number) return null

  const details = [
    ["Name", values.name],
    ["Phone", values.phone],
    ["Email", values.email],
    ["Event type", values.eventType],
    ["Preferred location", values.location],
    ["Event date", values.eventDate],
    ["Guests", values.guests],
    ["Estimated budget", values.budget],
    ["Additional details", values.details],
  ]
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`)

  const message = `Hello ${SITE.brand}, I would love to plan a celebration.\n\n${details.join("\n")}`
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function getWhatsAppContactUrl() {
  const number = getConfiguredNumber()
  return number ? `https://wa.me/${number}` : null
}
