import { useEffect } from "react"

/**
 * useSEO — Mengatur document title dan meta description per halaman.
 *
 * @param {string} title - Judul halaman
 * @param {string} description - Meta description
 */
export default function useSEO(title, description) {
  useEffect(() => {
    const prevTitle = document.title
    document.title = title ? `${title} — Portofolio` : "Portofolio"

    // Update meta description
    let meta = document.querySelector('meta[name="description"]')
    const prevDesc = meta?.getAttribute("content") || ""
    if (meta && description) {
      meta.setAttribute("content", description)
    }

    // Update OG title
    let ogTitle = document.querySelector('meta[property="og:title"]')
    if (ogTitle) {
      ogTitle.setAttribute("content", title || "Portofolio")
    }

    // Update OG description
    let ogDesc = document.querySelector('meta[property="og:description"]')
    if (ogDesc && description) {
      ogDesc.setAttribute("content", description)
    }

    return () => {
      document.title = prevTitle
      if (meta) meta.setAttribute("content", prevDesc)
    }
  }, [title, description])
}
