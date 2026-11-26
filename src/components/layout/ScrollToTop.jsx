import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * ScrollToTop — scroll ke atas setiap kali rute berubah.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])

  return null
}
