import { AnimatePresence, motion } from "framer-motion"
import { ArrowLeft, ArrowRight, X } from "lucide-react"

export function ImageLightbox({ images, activeIndex, onClose, onPrevious, onNext, title }) {
  const image = activeIndex === null ? null : images[activeIndex]

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
          <div className="lightbox__topline">
            <span>{title}</span>
            <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(images.length).padStart(2, "0")}</span>
            <button type="button" onClick={onClose} aria-label="Close gallery"><X size={22} /></button>
          </div>
          <button className="lightbox__arrow lightbox__arrow--left" type="button" onClick={onPrevious} aria-label="Previous image"><ArrowLeft size={22} /></button>
          <motion.img
            key={image.src}
            className="lightbox__image"
            src={image.src}
            alt={image.alt}
            style={{ objectPosition: image.position }}
            initial={{ opacity: 0.55, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
          />
          <button className="lightbox__arrow lightbox__arrow--right" type="button" onClick={onNext} aria-label="Next image"><ArrowRight size={22} /></button>
          <p className="lightbox__caption">{image.alt}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
