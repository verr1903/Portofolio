import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"
import "./IntroOverlay.css"

/**
 * IntroOverlay — Animasi pembuka website portfolio.
 *
 * Urutan animasi:
 * 1. Layar gelap, garis tipis horizontal muncul di tengah
 * 2. Garis melebar, lalu teks "<V />" fade-in di tengah
 * 3. Nama "VERRY ADRIAN" muncul letter-by-letter di bawah logo
 * 4. Subtitle "Full-stack Developer" fade in
 * 5. Seluruh overlay slide-up keluar layar — reveal konten website
 *
 * Hanya tampil sekali per sesi (sessionStorage).
 * Bisa di-skip dengan klik.
 */

const EASE_SMOOTH = [0.76, 0, 0.24, 1]
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

const NAME_LETTERS = "VERRY ADRIAN".split("")
const SESSION_KEY = "intro_played"

export default function IntroOverlay({ onComplete }) {
  const prefersReduced = useReducedMotionSafe()
  const [show, setShow] = useState(() => {
    if (prefersReduced) return false
    return !sessionStorage.getItem(SESSION_KEY)
  })
  const [phase, setPhase] = useState(0)

  const finish = useCallback(() => {
    setShow(false)
    sessionStorage.setItem(SESSION_KEY, "1")
    onComplete?.()
  }, [onComplete])

  // Orchestrasi fase animasi via timer
  useEffect(() => {
    if (!show) return

    const timers = []

    // Phase 1: garis muncul (sudah langsung)
    // Phase 2: logo "<V />" muncul - 600ms
    timers.push(setTimeout(() => setPhase(1), 600))

    // Phase 3: nama letter-stagger - 1200ms
    timers.push(setTimeout(() => setPhase(2), 1200))

    // Phase 4: subtitle - 2000ms
    timers.push(setTimeout(() => setPhase(3), 2000))

    // Phase 5: exit - 3200ms
    timers.push(setTimeout(() => finish(), 3200))

    return () => timers.forEach(clearTimeout)
  }, [show, finish])

  // Skip on click
  const handleSkip = useCallback(() => {
    if (show) finish()
  }, [show, finish])

  if (!show && phase === 0) {
    // Sudah pernah diputar sesi ini
    return null
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro-overlay"
          onClick={handleSkip}
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.9, ease: EASE_SMOOTH },
          }}
          aria-hidden="true"
        >
          {/* Latar belakang gelap */}
          <div className="intro-overlay__bg" />

          {/* Garis horizontal dekoratif */}
          <motion.div
            className="intro-overlay__line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          />

          {/* Logo "<V />" */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                className="intro-overlay__logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                <span className="intro-overlay__bracket">&lt;</span>
                <span className="intro-overlay__v">V</span>
                <span className="intro-overlay__bracket"> /&gt;</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nama — letter stagger */}
          <div className="intro-overlay__name">
            {phase >= 2 &&
              NAME_LETTERS.map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  className={
                    letter === " "
                      ? "intro-overlay__space"
                      : "intro-overlay__letter"
                  }
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: EASE_OUT_EXPO,
                    delay: i * 0.04,
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
          </div>

          {/* Subtitle */}
          <AnimatePresence>
            {phase >= 3 && (
              <motion.p
                className="intro-overlay__subtitle"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              >
                Full-stack Developer
              </motion.p>
            )}
          </AnimatePresence>

          {/* Indikator skip */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.span
                className="intro-overlay__skip"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                klik untuk skip
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
