import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const dateKey = (date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-")

export function MultiDateCalendar({ selected, onChange }) {
  const [month, setMonth] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })
  const firstDay = month.getDay()
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const monthLabel = month.toLocaleDateString("en-IN", { month: "long", year: "numeric" })

  const toggleDate = (date) => {
    const key = dateKey(date)
    onChange(selected.includes(key) ? selected.filter((item) => item !== key) : [...selected, key].sort())
  }

  return (
    <fieldset className="date-picker form-field--wide">
      <legend>Preferred dates <span>(select one or more)</span></legend>
      <p id="date-help">Choose all the dates you have in mind. Select a date again to remove it.</p>
      <div className="date-picker__calendar" aria-describedby="date-help">
        <div className="date-picker__heading">
          <button type="button" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><ChevronLeft size={18} aria-hidden="true" /></button>
          <strong aria-live="polite">{monthLabel}</strong>
          <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><ChevronRight size={18} aria-hidden="true" /></button>
        </div>
        <div className="date-picker__grid">
          {weekdays.map((day) => <span className="date-picker__weekday" key={day}>{day}</span>)}
          {Array.from({ length: firstDay }, (_, index) => <span key={`blank-${index}`} />)}
          {Array.from({ length: daysInMonth }, (_, index) => {
            const date = new Date(month.getFullYear(), month.getMonth(), index + 1)
            const key = dateKey(date)
            return <button type="button" key={key} aria-label={date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} aria-pressed={selected.includes(key)} onClick={() => toggleDate(date)}>{index + 1}</button>
          })}
        </div>
      </div>
      <p className="date-picker__selected" aria-live="polite">{selected.length ? `Selected: ${selected.map((value) => new Date(`${value}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })).join(", ")}` : "No dates selected yet."}</p>
    </fieldset>
  )
}
