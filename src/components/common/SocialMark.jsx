const SOCIAL_MARKS = {
  instagram: "https://thesvg.org/icons/instagram/default.svg",
  facebook: "https://thesvg.org/icons/facebook/default.svg",
  youtube: "https://thesvg.org/icons/youtube/default.svg",
}

export function SocialMark({ brand }) {
  const source = SOCIAL_MARKS[brand]
  if (!source) return null

  return <img className="social-mark" src={source} alt="" aria-hidden="true" loading="lazy" />
}
