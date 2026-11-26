import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * ScrollToTop — scroll ke atas setiap kali rute berubah,
 * atau ke target section jika ada hash (mis. /#project).
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const timer = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          const wrapper = el.closest("[data-sticky-wrapper]") || el
          const top = wrapper.getBoundingClientRect().top + window.scrollY
          window.scrollTo({ top, behavior: "smooth" })
        }
      }, 450)
      return () => clearTimeout(timer)
    }

    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname, hash])

  return null
}
