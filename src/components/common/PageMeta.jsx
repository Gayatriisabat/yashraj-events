import { useEffect } from "react"

export function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Yashraj Events`
    let descriptionTag = document.querySelector('meta[name="description"]')

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta")
      descriptionTag.name = "description"
      document.head.appendChild(descriptionTag)
    }

    descriptionTag.content = description
  }, [title, description])

  return null
}
