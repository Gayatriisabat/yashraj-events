import { ENQUIRY_INSPIRATION as photos } from "./enquiry-inspiration"

export const EVENTS = [
  {
    slug: "forest-themed-wedding", number: "01", title: "Floral Mandap", category: "Weddings", filter: "weddings",
    palette: "Ivory · pink · gold",
    description: "An outdoor mandap framed by pink and white flowers, flowing garlands and warm gold details.",
    cover: photos[4], images: [photos[4], photos[15]], featured: true,
  },
  {
    slug: "enchanted-forest", number: "02", title: "Garden Celebration", category: "Celebrations", filter: "celebrations",
    palette: "Marigold · sunflower · garden green",
    description: "A joyful garden setting with sunflowers, marigold strands and a bright, welcoming palette.",
    cover: photos[10], images: [photos[10], photos[7]], featured: true,
  },
  {
    slug: "extravagant-reception", number: "03", title: "Floral Reception", category: "Receptions", filter: "receptions",
    palette: "Blush · ivory · gold",
    description: "Reception inspiration with flower-filled arches, warm lighting and elegant seating.",
    cover: photos[5], images: [photos[5], photos[0], photos[16]], featured: true,
  },
  {
    slug: "royal-red-and-gold", number: "04", title: "Royal Red & Gold", category: "Weddings", filter: "weddings",
    palette: "Ceremonial red · warm gold · evening light",
    description: "Dramatic red floral installations, gold frames and glowing chandeliers create a striking evening setting.",
    cover: photos[14], images: [photos[14], photos[11]], featured: true,
  },
  {
    slug: "south-indian-traditional", number: "05", title: "Marigold Celebrations", category: "Traditions", filter: "celebrations",
    palette: "Marigold · sunshine yellow · antique gold",
    description: "Bright marigold garlands and golden accents bring a festive warmth to traditional ceremonies.",
    cover: photos[9], images: [photos[9], photos[8], photos[1]], featured: true,
  },
  {
    slug: "santorini-florals", number: "06", title: "Floral Arches", category: "Floral Styling", filter: "styling",
    palette: "Blush · ivory · candlelight",
    description: "Soft floral arrangements, elegant arches and glowing lights create an inviting celebration backdrop.",
    cover: photos[3], images: [photos[3], photos[6]], featured: false,
  },
  {
    slug: "hot-pink-flamingo", number: "07", title: "Colourful Entrances", category: "Celebrations", filter: "celebrations",
    palette: "Fuchsia · marigold · garden green",
    description: "Vibrant entrances pair bright fabrics, flowers and festive details for a joyful welcome.",
    cover: photos[13], images: [photos[13], photos[17]], featured: false,
  },
  {
    slug: "restyling-and-recreating", number: "08", title: "Re-Styling & Re-Creating", category: "Event Design", filter: "styling",
    palette: "Floral colour · candlelight · greenery",
    description: "A collection of floral backdrops and welcoming entrances, each with its own atmosphere and details.",
    cover: photos[2], images: [photos[2], photos[12], photos[16]], featured: false,
  },
]

export const FEATURED_EVENTS = EVENTS.filter((event) => event.featured)
