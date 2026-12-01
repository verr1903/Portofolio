import { useEffect, useId, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Award, Maximize2, X } from "lucide-react"
import ImageWithSkeleton from "./ImageWithSkeleton"
import Chip from "./Chip"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

const easeSmooth = [0.22, 1, 0.36, 1]

/**
 * ModalCards — Grid card yang dapat diklik dan mengembang (expand)
 * menjadi modal layar penuh menggunakan Framer Motion shared layoutId.
 *
 * Props:
 *  - items: Array<{
 *      id: string,
 *      title: string,
 *      issuer: string,
 *      image: string,
 *      shortDescription: string,
 *      description: string,
 *      topics?: string[]
 *    }>
 */
export default function ModalCards({ items = [] }) {
  const [activeItem, setActiveItem] = useState(null)
  const layoutPrefix = useId()
  const prefersReduced = useReducedMotionSafe()

  // Tutup modal dengan tombol Escape & kunci scroll body saat modal terbuka
  useEffect(() => {
    if (!activeItem) return undefined

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveItem(null)
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeItem])

  const springTransition = prefersReduced
    ? { duration: 0.01 }
    : { type: "spring", stiffness: 320, damping: 30 }

  return (
    <>
      {/* Grid Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {items.map((item, i) => {
          const cardLayoutId = prefersReduced
            ? undefined
            : `${layoutPrefix}-card-${item.id}`
          const imageLayoutId = prefersReduced
            ? undefined
            : `${layoutPrefix}-image-${item.id}`

          return (
            <motion.button
              key={item.id}
              type="button"
              layoutId={cardLayoutId}
              onClick={() => setActiveItem(item)}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                ease: easeSmooth,
                delay: i * 0.06,
              }}
              whileHover={prefersReduced ? undefined : { y: -6 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              aria-label={`Buka detail kredensial ${item.title}`}
              className="group text-left rounded-2xl overflow-hidden bg-surface-card border border-border-subtle
                         hover:border-accent/40 hover:shadow-[0_0_30px_rgba(184,149,82,0.16)]
                         transition-colors duration-300 cursor-pointer flex flex-col
                         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {/* Gambar sertifikat */}
              <motion.div
                layoutId={imageLayoutId}
                transition={springTransition}
                className="relative w-full overflow-hidden border-b border-border-subtle bg-bg-primary"
              >
                <ImageWithSkeleton
                  src={item.image}
                  alt={`Sertifikat ${item.title}`}
                  aspectRatio="16/11"
                  className="w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  className="absolute top-3 right-3 z-20 flex items-center justify-center w-8 h-8 rounded-full
                             bg-bg-primary/90 text-text-primary border border-border-subtle backdrop-blur-sm
                             opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  aria-hidden="true"
                >
                  <Maximize2 size={14} />
                </span>
              </motion.div>

              {/* Ringkasan */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-xs font-medium text-accent mb-2">
                  <Award size={14} className="shrink-0" />
                  <span className="truncate">{item.issuer}</span>
                </div>
                <h3 className="font-heading font-semibold text-base md:text-lg text-text-primary mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 mt-auto">
                  {item.shortDescription}
                </p>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Full-Screen Expandable Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 md:p-8 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
            onClick={() => setActiveItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              layoutId={
                prefersReduced
                  ? undefined
                  : `${layoutPrefix}-card-${activeItem.id}`
              }
              transition={springTransition}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-auto rounded-3xl overflow-hidden bg-bg-primary border border-border-subtle shadow-2xl"
            >
              {/* Tombol tutup */}
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Tutup detail kredensial"
                className="absolute top-4 right-4 z-30 flex items-center justify-center w-10 h-10 rounded-full
                           bg-bg-primary/90 text-text-primary border border-border-subtle backdrop-blur-md
                           hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Gambar sertifikat ukuran penuh */}
              <motion.div
                layoutId={
                  prefersReduced
                    ? undefined
                    : `${layoutPrefix}-image-${activeItem.id}`
                }
                transition={springTransition}
                className="w-full bg-surface-card border-b border-border-subtle"
              >
                <img
                  src={activeItem.image}
                  alt={`Sertifikat ${activeItem.title}`}
                  className="w-full max-h-[60vh] object-contain mx-auto p-3 md:p-6"
                />
              </motion.div>

              {/* Detail deskripsi kredensial */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-accent mb-2">
                  <Award size={16} />
                  <span>{activeItem.issuer}</span>
                </div>

                <h3 className="font-heading font-bold text-2xl md:text-3xl text-text-primary mb-3">
                  {activeItem.title}
                </h3>

                <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-6">
                  {activeItem.description}
                </p>

                {activeItem.topics && activeItem.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {activeItem.topics.map((topic) => (
                      <Chip key={topic}>{topic}</Chip>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
