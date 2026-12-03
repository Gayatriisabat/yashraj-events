import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { ImageLightbox } from "./ImageLightbox"
import { ResponsiveImage } from "../common/ResponsiveImage"

export function EventGallery({ event }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const triggerRef = useRef(null)

  useEffect(() => {
    if (activeIndex === null) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (eventKey) => {
      if (eventKey.key === "Escape") setActiveIndex(null)
      if (eventKey.key === "ArrowLeft") setActiveIndex((index) => (index + event.images.length - 1) % event.images.length)
      if (eventKey.key === "ArrowRight") setActiveIndex((index) => (index + 1) % event.images.length)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [activeIndex, event.images.length])

  const openImage = (index, target) => {
    triggerRef.current = target
    setActiveIndex(index)
  }

  const closeLightbox = () => {
    setActiveIndex(null)
    window.requestAnimationFrame(() => triggerRef.current?.focus())
  }

  const step = (direction) => {
    setActiveIndex((index) => (index + direction + event.images.length) % event.images.length)
  }

  return (
    <>
      <div className="gallery-grid">
        {event.images.map((image, index) => (
          <button className={`gallery-tile gallery-tile--${index % 4}`} key={`${image.src}-${index}`} type="button" onClick={(eventClick) => openImage(index, eventClick.currentTarget)} aria-label={`Open photo ${index + 1}: ${image.alt}`}>
            <ResponsiveImage src={image.src} alt={image.alt} style={{ objectPosition: image.position }} />
            <span className="gallery-tile__expand" aria-hidden="true"><ArrowUpRight size={18} /></span>
          </button>
        ))}
      </div>
      <ImageLightbox
        images={event.images}
        activeIndex={activeIndex}
        onClose={closeLightbox}
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
        title={event.title}
      />
    </>
  )
}
