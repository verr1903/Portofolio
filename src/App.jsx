import { lazy, Suspense, useEffect, useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import PageTransition from "./components/layout/PageTransition"
import ScrollToTop from "./components/layout/ScrollToTop"
import IntroOverlay from "./components/layout/IntroOverlay"
import Home from "./pages/Home"

// Lazy-load halaman sekunder & efek WebGL berat agar bundle awal tetap ringan
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"))
const NotFound = lazy(() => import("./pages/NotFound"))
const SideRays = lazy(() => import("./components/ui/SideRays"))
const GlowCursor = lazy(() => import("./components/ui/GlowCursor"))

function App() {
  const [introComplete, setIntroComplete] = useState(
    () => !!sessionStorage.getItem("intro_played")
  )
  const [hasFinePointer, setHasFinePointer] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: fine)").matches
      : true
  )

  // Pantau perangkat pointer (GlowCursor hanya aktif pada perangkat desktop ber-mouse)
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)")
    const onChange = (e) => setHasFinePointer(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  return (
    <BrowserRouter>
      {/* Intro overlay — tampil sekali per sesi */}
      <IntroOverlay onComplete={() => setIntroComplete(true)} />

      <ScrollToTop />

      {/* Background & cursor — dimuat lazy & tampil setelah intro selesai */}
      {introComplete && (
        <Suspense fallback={null}>
          <SideRays
            rayColor1="#B89552"
            rayColor2="#E5D5B5"
            origin="top-right"
            speed={2.5}
            intensity={2}
            spread={2}
            density={5}
            followMouse={false}
            maxDevicePixelRatio={1}
            className="fixed inset-0 z-0 pointer-events-none"
          />
          {hasFinePointer && (
            <GlowCursor
              color="#B89552"
              intensity={1.3}
              trailWidth={3}
              linger={1.4}
              glow={1.2}
              clickBurst
              quality="medium"
              maxDevicePixelRatio={1.5}
              theme="light"
              className="fixed inset-0 z-40 pointer-events-none"
            />
          )}
        </Suspense>
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">
          <PageTransition>
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
