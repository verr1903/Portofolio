import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Skeleton from "./Skeleton"

/**
 * ImageWithSkeleton — Menampilkan skeleton shimmer saat gambar belum dimuat,
 * lalu fade-in ke gambar asli setelah onLoad terpicu.
 *
 * Props:
 *  - src: URL gambar
 *  - alt: teks alternatif (wajib)
 *  - aspectRatio: rasio CSS (default: "16/10")
 *  - className: class tambahan untuk wrapper
 *  - imgClassName: class tambahan untuk <img>
 *  - ...rest: props lain diteruskan ke <img>
 */
export default function ImageWithSkeleton({
  src,
  alt,
  aspectRatio = "16/10",
  className = "",
  imgClassName = "",
  ...rest
}) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio }}
    >
      {/* Skeleton placeholder */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            className="absolute inset-0 z-10"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Skeleton width="100%" height="100%" borderRadius="0" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actual image */}
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full h-full object-cover ${imgClassName}`}
        {...rest}
      />
    </div>
  )
}
