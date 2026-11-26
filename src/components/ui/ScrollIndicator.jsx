import { motion } from "framer-motion"

/**
 * ScrollIndicator — Indikator scroll di bagian bawah hero.
 * Animasi bounce halus mengundang pengguna untuk scroll ke bawah.
 */
export default function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.6 }}
    >
      <span className="text-text-secondary text-xs tracking-widest uppercase">
        Scroll
      </span>
      <motion.div
        className="w-5 h-9 rounded-full border-2 border-text-secondary/40 flex justify-center pt-1.5"
        aria-hidden="true"
      >
        <motion.div
          className="w-1 h-2 rounded-full bg-accent"
          animate={{
            y: [0, 10, 0],
            opacity: [1, 0.3, 1],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </motion.div>
  )
}
