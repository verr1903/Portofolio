import { useRef, useState, useCallback } from "react"
import { useMotionValue, useSpring, motion } from "framer-motion"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

/**
 * MagneticWrap — Wrapper yang membuat anak-anaknya sedikit mengikuti arah kursor.
 * Hanya aktif pada perangkat pointer (bukan sentuh) dan saat prefers-reduced-motion tidak aktif.
 *
 * Props:
 *  - children: elemen yang dibungkus
 *  - strength: kekuatan efek (default: 0.3)
 *  - className: class tambahan
 */
export default function MagneticWrap({
  children,
  strength = 0.3,
  className = "",
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotionSafe()
  const [_hovered, setHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 300, damping: 25 })
  const springY = useSpring(y, { stiffness: 300, damping: 25 })

  const handleMouseMove = useCallback(
    (e) => {
      if (prefersReduced || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      x.set((e.clientX - centerX) * strength)
      y.set((e.clientY - centerY) * strength)
    },
    [prefersReduced, strength, x, y]
  )

  const handleMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
    setHovered(false)
  }, [x, y])

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  )
}
