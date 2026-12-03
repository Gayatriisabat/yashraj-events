import { ENQUIRY_INSPIRATION as photos } from "./enquiry-inspiration"

export const SERVICES = [
  {
    slug: "wedding-planning", title: "Pre-wedding Planning", shortTitle: "Planning",
    description: "A thoughtful plan for the celebration ahead, shaped around your vision, priorities and traditions.",
    image: photos[4].src, imageAlt: photos[4].alt,
    offerings: ["Personalised planning", "Celebration concepts", "Timelines and schedules"],
  },
  {
    slug: "vendor-management", title: "Vendor Management", shortTitle: "Vendors",
    description: "We bring the right people together and coordinate the many moving parts of your wedding.",
    image: photos[5].src, imageAlt: photos[5].alt,
    offerings: ["Vendor coordination", "Planning and communication", "Keeping every detail on track"],
  },
  {
    slug: "design-decor", title: "Design & Decor", shortTitle: "Design",
    description: "Creative concepts and meaningful details that bring your celebration to life in a way that feels distinctly yours.",
    image: photos[13].src, imageAlt: photos[13].alt,
    offerings: ["Creative event concepts", "Décor and styling", "A personalised look and feel"],
  },
  {
    slug: "guest-hospitality", title: "Guest & Hospitality Management", shortTitle: "Hospitality",
    description: "A warm, considered experience for the people sharing your most important moments.",
    image: photos[12].src, imageAlt: photos[12].alt,
    offerings: ["Guest coordination", "Hospitality planning", "Welcoming arrivals"],
  },
  {
    slug: "event-coordination", title: "Event Coordination", shortTitle: "Coordination",
    description: "From schedules to suppliers, we bring each element together for a seamless celebration.",
    image: photos[2].src, imageAlt: photos[2].alt,
    offerings: ["Schedule coordination", "Vendor communication", "Event flow"],
  },
  {
    slug: "bride-groom-assistance", title: "Bride & Groom Assistance", shortTitle: "Couple care",
    description: "Thoughtful support for the couple, so you can be present and enjoy every moment.",
    image: photos[15].src, imageAlt: photos[15].alt,
    offerings: ["Personalised assistance", "Coordinating key moments", "Support throughout the celebration"],
  },
  {
    slug: "destination-events", title: "Destination Wedding Services", shortTitle: "Destinations",
    description: "A beautiful change of scenery with the details carefully coordinated wherever your story takes you.",
    image: photos[10].src, imageAlt: photos[10].alt,
    offerings: ["Destination planning", "Guest and vendor coordination", "Multi-day celebration schedules"],
  },
  {
    slug: "on-the-day-management", title: "On-the-day Management", shortTitle: "Wedding day",
    description: "Calm, attentive management on the day, bringing the plan together while you enjoy the celebration.",
    image: photos[0].src, imageAlt: photos[0].alt,
    offerings: ["On-site coordination", "Schedule management", "A seamless celebration"],
  },
  {
    slug: "post-wedding-services", title: "Post-wedding Services", shortTitle: "After the celebration",
    description: "Our care continues beyond the final celebration, helping bring the remaining details together.",
    image: photos[16].src, imageAlt: photos[16].alt,
    offerings: ["Post-wedding coordination", "Follow-up on remaining details", "A thoughtful finish"],
  },
]
