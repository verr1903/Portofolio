import { useReducedMotion } from "framer-motion"

/**
 * useReducedMotionSafe — Wrapper di atas useReducedMotion dari Framer Motion.
 * 
 * Mengembalikan true jika pengguna mengaktifkan prefers-reduced-motion.
 * Komponen dapat memakai ini untuk:
 *  - Menonaktifkan parallax
 *  - Menonaktifkan magnetic effect
 *  - Menyederhanakan animasi menjadi fade saja
 *  - Menonaktifkan overlapping scale
 */
export default function useReducedMotionSafe() {
  const prefersReduced = useReducedMotion()
  return prefersReduced ?? false
}
