import { useState } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import PageTransition from "./components/layout/PageTransition"
import ScrollToTop from "./components/layout/ScrollToTop"
import IntroOverlay from "./components/layout/IntroOverlay"
import GlowCursor from "./components/ui/GlowCursor"
import SideRays from "./components/ui/SideRays"
import Home from "./pages/Home"
import ProjectDetail from "./pages/ProjectDetail"
import NotFound from "./pages/NotFound"

function App() {
  const [introComplete, setIntroComplete] = useState(
    () => !!sessionStorage.getItem("intro_played")
  )

  return (
    <BrowserRouter>
      {/* Intro overlay — tampil sekali per sesi */}
      <IntroOverlay onComplete={() => setIntroComplete(true)} />

      <ScrollToTop />
      {/* Background & cursor — tampil setelah intro selesai */}
      {introComplete && (
        <SideRays
          rayColor1="#8B5CF6"
          rayColor2="#C4B5FD"
          origin="top-right"
          speed={2.5}
          intensity={2}
          spread={2}
          density={5}
          followMouse={false}
          className="fixed inset-0 z-0 pointer-events-none"
        />
      )}
      {introComplete && (
        <GlowCursor
          color="#8B5CF6"
          intensity={1.3}
          trailWidth={3}
          linger={1.4}
          glow={1.2}
          clickBurst
          theme="light"
          className="fixed inset-0 z-40 pointer-events-none"
        />
      )}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1">
          <PageTransition>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
