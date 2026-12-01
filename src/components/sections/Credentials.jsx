import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import MaskedText from "../ui/MaskedText"
import ModalCards from "../ui/ModalCards"
import credentials from "../../data/credentials"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

/**
 * Credentials — Section kredensial & sertifikasi di halaman utama.
 * Dilengkapi filter kategori dengan animasi sliding pill.
 */
export default function Credentials() {
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const prefersReduced = useReducedMotionSafe()

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(credentials.map((item) => item.category).filter(Boolean))
    )
    return ["Semua", ...unique]
  }, [])

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Semua") return credentials
    return credentials.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section
      id="kredensial"
      aria-label="Kredensial dan Sertifikasi"
      className="relative bg-bg-primary py-24 md:py-32 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-4 text-center"
        >
          Kredensial
        </MaskedText>

        <p className="text-text-secondary text-sm md:text-base text-center max-w-2xl mx-auto mb-10">
          Sertifikasi dan dokumen akademik terverifikasi. Klik kartu untuk melihat deskripsi, lalu klik gambar untuk memperbesar &amp; zoom.
        </p>

        {/* Filter kategori dengan sliding pill */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
          role="tablist"
          aria-label="Filter kategori kredensial"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-bg-primary"
                    : "text-text-secondary hover:text-text-primary border border-border-subtle bg-surface-card"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="credential-filter-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0.01 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 rounded-full bg-accent z-0"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Modal Cards */}
        <ModalCards items={filteredItems} />
      </div>
    </section>
  )
}
