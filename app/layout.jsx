import "../src/styles.css"

export const metadata = {
  title: "Yashraj Events — Every Celebration, Perfectly Crafted",
  description:
    "Personalised, stress-free weddings and destination celebrations by Yashraj Events, based in Pune.",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    title: "Yashraj Events — Every Celebration, Perfectly Crafted",
    description:
      "Personalised weddings and celebrations, thoughtfully planned in Pune and beyond.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0063.JPG-9V357bD1ZOctARnT0oup5FzO0yCTR4.jpeg",
    ],
  },
}

export const viewport = {
  themeColor: "#faf8f3",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
