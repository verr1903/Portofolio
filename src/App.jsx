import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import PageTransition from "./components/layout/PageTransition"
import ScrollToTop from "./components/layout/ScrollToTop"
import Particles from "./components/ui/Particles"
import Home from "./pages/Home"
import ProjectDetail from "./pages/ProjectDetail"
import NotFound from "./pages/NotFound"

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Background Particles Web */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <Particles
          particleColors={["#a4c1e3", "#d9dadc", "#4d9fff"]}
          particleCount={650}
          particleSpread={13}
          speed={0.06}
          particleBaseSize={140}
          glow={0.9}
          twinkle={0.05}
          moveParticlesOnHover
          hoverEffect="parallax"
          sizeRandomness={1}
          shape="circle"
          depthOfField={1.1}
          connections={false}
          connectionDistance={110}
          particleHoverFactor={1}
          hoverRadius={140}
          drift="down"
          driftSpeed={1}
          alphaParticles
          disableRotation={false}
          cameraDistance={30}
          variation={0}
          opacity={0.4}
          clickBurst
          intro
          lightMode={false}
        />
      </div>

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
