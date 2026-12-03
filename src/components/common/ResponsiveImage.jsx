"use client"

import { useEffect, useRef, useState } from "react"

export function ResponsiveImage({ src, alt, preload = false, ...props }) {
  const imageRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(preload)

  useEffect(() => {
    if (preload || shouldLoad || !imageRef.current) return undefined
    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true)
        observer.disconnect()
      }
    }, { rootMargin: "400px 0px" })

    observer.observe(imageRef.current)
    return () => observer.disconnect()
  }, [preload, shouldLoad])

  return <img {...props} ref={imageRef} src={shouldLoad ? src : undefined} alt={alt} loading={preload ? "eager" : "lazy"} decoding="async" />
}
