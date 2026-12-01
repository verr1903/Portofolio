import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import {
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react"
import ImageWithSkeleton from "./ImageWithSkeleton"
import InfiniteCarousel from "./InfiniteCarousel"
import Chip from "./Chip"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

const MIN_ZOOM = 1
const MAX_ZOOM = 3
const ZOOM_STEP = 0.4

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

/**
 * CredentialCard — Card individual dengan efek pointer spotlight,
 * preview gambar penuh tanpa terpotong (object-contain), dan animasi hover halus.
 */
function CredentialCard({ item, index, onOpen, prefersReduced }) {
  const cardRef = useRef(null)
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, visible: false })
  const isPdf = Boolean(item.pdf)

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setSpotlight({ x, y, visible: true })
  }

  return (
    <motion.button
      ref={cardRef}
      type="button"
      onClick={onOpen}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, visible: false }))}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      aria-label={`Buka detail kredensial ${item.title}`}
      className="group relative h-full w-full text-left rounded-2xl overflow-hidden bg-surface-card border border-border-subtle
                 hover:border-accent/45 hover:shadow-[0_14px_38px_rgba(23,23,23,0.08),0_0_28px_rgba(184,149,82,0.14)]
                 transition-all duration-300 cursor-pointer flex flex-col
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* Pointer-tracking gold spotlight */}
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: spotlight.visible ? 1 : 0,
            background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(184, 149, 82, 0.12), transparent 65%)`,
          }}
        />
      )}

      {/* Garis aksen tipis di bagian atas saat hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-20 origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
        }}
      />

      {/* Preview gambar utuh atau dokumen PDF */}
      <div className="relative w-full bg-bg-primary/80 border-b border-border-subtle p-3">
        <div className="relative rounded-xl overflow-hidden bg-white shadow-[inset_0_0_0_1px_rgba(23,23,23,0.05)]">
          {isPdf ? (
            <div
              className="w-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-[#F9F8F4] to-[#EFECE3] text-text-primary transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              style={{ aspectRatio: "16/11" }}
            >
              <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/15 text-accent border border-accent/25 shadow-sm">
                <FileText size={28} />
              </span>
              <div className="text-center">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-accent text-bg-primary mb-1.5">
                  Dokumen PDF
                </span>
                <p className="text-xs text-text-secondary">
                  Klik untuk pratinjau &amp; unduh dokumen
                </p>
              </div>
            </div>
          ) : (
            <ImageWithSkeleton
              src={item.image}
              alt={`Sertifikat ${item.title}`}
              aspectRatio="16/11"
              className="w-full"
              imgClassName="!object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
        </div>

        {/* Badge nomor urut */}
        <span
          className="absolute top-5 left-5 z-20 px-2 py-0.5 rounded-full text-[11px] font-medium
                     bg-bg-primary/90 text-text-secondary border border-border-subtle backdrop-blur-sm"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Hint icon */}
        <span
          className="absolute top-5 right-5 z-20 flex items-center justify-center w-8 h-8 rounded-full
                     bg-bg-primary/95 text-text-primary border border-border-subtle shadow-sm backdrop-blur-sm
                     opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200"
          aria-hidden="true"
        >
          <ZoomIn size={14} className="text-accent" />
        </span>
      </div>

      {/* Ringkasan */}
      <div className="relative z-10 p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs font-medium text-accent mb-2">
          <Award size={14} className="shrink-0" />
          <span className="truncate">{item.issuer}</span>
        </div>

        <h3 className="font-heading font-semibold text-base md:text-lg text-text-primary mb-2 line-clamp-2 group-hover:text-accent transition-colors duration-300">
          {item.title}
        </h3>

        <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 mb-4">
          {item.shortDescription}
        </p>

        <div className="mt-auto pt-3 border-t border-border-subtle/70 flex items-center justify-between text-xs font-medium text-text-secondary group-hover:text-accent transition-colors">
          <span>Lihat Detail</span>
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.button>
  )
}

/**
 * ImageZoomViewer — Overlay layar penuh interaktif untuk melihat gambar secara utuh,
 * mendukung zoom in/out (+/-/scroll/double-click) dan geser (pan/drag) saat di-zoom.
 */
function ImageZoomViewer({ item, onClose, prefersReduced }) {
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 })

  const updateZoom = useCallback((nextZoom) => {
    const clamped = Number(clamp(nextZoom, MIN_ZOOM, MAX_ZOOM).toFixed(2))
    setZoom(clamped)
    if (clamped <= 1) {
      setPan({ x: 0, y: 0 })
    }
  }, [])

  const handleWheel = (e) => {
    const delta = e.deltaY < 0 ? 0.2 : -0.2
    updateZoom(zoom + delta)
  }

  const handlePointerDown = (e) => {
    if (zoom <= 1) return
    e.preventDefault()
    setDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    }
  }

  const handlePointerMove = (e) => {
    if (!dragging) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    })
  }

  const handlePointerUp = () => {
    setDragging(false)
  }

  const handleDoubleClick = () => {
    updateZoom(zoom > 1 ? 1 : 2)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-md select-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Zoom gambar ${item.title}`}
      onClick={() => {
        if (zoom <= 1) onClose()
      }}
    >
      {/* Toolbar atas */}
      <div
        className="relative z-20 flex items-center justify-between gap-4 px-4 md:px-8 py-3.5 border-b border-white/10 bg-black/50 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs text-[#B89552] font-medium truncate">
            {item.issuer}
          </p>
          <h4 className="font-heading font-semibold text-sm md:text-base truncate">
            {item.title}
          </h4>
        </div>

        {/* Kontrol Zoom */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => updateZoom(zoom - ZOOM_STEP)}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Perkecil gambar"
            className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ZoomOut size={16} />
          </button>

          <span className="min-w-[46px] sm:min-w-[54px] text-center text-xs font-medium tabular-nums">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => updateZoom(zoom + ZOOM_STEP)}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Perbesar gambar"
            className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ZoomIn size={16} />
          </button>

          <button
            type="button"
            onClick={() => updateZoom(1)}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="Reset zoom"
            title="Reset ke 100%"
            className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <RotateCcw size={16} />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup mode zoom"
            className="ml-1 min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 flex items-center justify-center p-2 rounded-lg border border-white/15 bg-white/10 hover:bg-[#B89552] hover:border-[#B89552] hover:text-black transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Area Kanvas Gambar */}
      <div
        className={`relative flex-1 flex items-center justify-center overflow-hidden p-3 md:p-8 touch-none ${
          zoom > 1
            ? dragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-zoom-in"
        }`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={(e) => {
          e.stopPropagation()
          handleDoubleClick()
        }}
        onClick={(e) => {
          e.stopPropagation()
          if (zoom === 1) updateZoom(1.8)
        }}
      >
        <motion.img
          src={item.image}
          alt={`Sertifikat ${item.title}`}
          draggable={false}
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{
            opacity: 1,
            scale: zoom,
            x: pan.x,
            y: pan.y,
          }}
          transition={
            dragging
              ? { duration: 0 }
              : { type: "spring", stiffness: 280, damping: 28 }
          }
          className="max-w-full max-h-[82vh] object-contain rounded-lg shadow-2xl"
        />
      </div>

      {/* Petunjuk singkat di bawah */}
      <div
        className="relative z-20 px-4 py-2.5 text-center text-[11px] md:text-xs text-white/65 border-t border-white/10 bg-black/50"
        onClick={(e) => e.stopPropagation()}
      >
        Klik atau scroll untuk zoom • Geser gambar saat diperbesar • Tekan{" "}
        <span className="text-white font-medium">Esc</span> untuk kembali
      </div>
    </motion.div>
  )
}

/**
 * ModalCards — Grid card kredensial yang membuka modal detail (gambar utuh + deskripsi),
 * dan klik gambar di dalam modal membuka viewer layar penuh dengan fitur zoom & pan.
 */
export default function ModalCards({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(null)
  const [isZoomed, setIsZoomed] = useState(false)
  const prefersReduced = useReducedMotionSafe()

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null

  // Reset active index jika daftar item berubah akibat filter
  useEffect(() => {
    setActiveIndex(null)
    setIsZoomed(false)
  }, [items])

  // Keyboard navigation & kunci scroll body saat modal terbuka
  useEffect(() => {
    if (activeIndex === null) return undefined

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false)
        } else {
          setActiveIndex(null)
        }
      } else if (!isZoomed && items.length > 1) {
        if (e.key === "ArrowRight") {
          setActiveIndex((prev) =>
            prev !== null ? (prev + 1) % items.length : null
          )
        } else if (e.key === "ArrowLeft") {
          setActiveIndex((prev) =>
            prev !== null ? (prev - 1 + items.length) % items.length : null
          )
        }
      }
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [activeIndex, isZoomed, items.length])

  const modalTransition = prefersReduced
    ? { duration: 0.01 }
    : { type: "spring", stiffness: 320, damping: 28 }

  return (
    <>
      {/* Carousel 3-per-view dengan infinite loop */}
      <InfiniteCarousel
        items={items}
        ariaLabel="Daftar kredensial dan sertifikasi"
        renderItem={(item, realIndex) => (
          <CredentialCard
            item={item}
            index={realIndex}
            prefersReduced={prefersReduced}
            onOpen={() => {
              setActiveIndex(realIndex)
              setIsZoomed(false)
            }}
          />
        )}
      />

      {/* Portal ke document.body agar fixed selalu tepat di tengah viewport (bebas dari transform StickySection/SectionReveal) */}
      {typeof document !== "undefined" &&
        createPortal(
          <>
            {/* Layer 1: Detail Modal (Gambar utuh + Deskripsi) */}
            <AnimatePresence>
              {activeItem && (
                <motion.div
                  className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 backdrop-blur-md p-3 md:p-8 overflow-y-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                  onClick={() => setActiveIndex(null)}
                  role="dialog"
                  aria-modal="true"
                  aria-label={activeItem.title}
                >
                  <motion.div
                    key={activeItem.id}
                    initial={
                      prefersReduced ? false : { opacity: 0, scale: 0.94, y: 20 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.95, y: 12 }
                    }
                    transition={modalTransition}
                    onClick={(e) => e.stopPropagation()}
                    className="relative w-full max-w-5xl max-h-[92dvh] md:max-h-[90dvh] rounded-2xl md:rounded-3xl overflow-hidden bg-bg-primary border border-border-subtle shadow-2xl flex flex-col"
                  >
              {/* Tombol tutup */}
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Tutup detail kredensial"
                className="absolute top-4 right-4 z-30 flex items-center justify-center w-10 h-10 rounded-full
                           bg-bg-primary/95 text-text-primary border border-border-subtle shadow-sm backdrop-blur-md
                           hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Konten 2 Kolom di Desktop */}
              <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] flex-1 min-h-0 overflow-y-auto lg:overflow-hidden">
                {/* Kolom Kiri: Gambar Sertifikat Utuh atau Pratinjau PDF */}
                <div className="bg-surface-card border-b lg:border-b-0 lg:border-r border-border-subtle p-4 md:p-6 flex items-center justify-center">
                  {activeItem.pdf ? (
                    <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[440px] flex flex-col rounded-2xl bg-white border border-border-subtle/80 overflow-hidden">
                      <iframe
                        src={activeItem.pdf}
                        title={`Dokumen ${activeItem.title}`}
                        className="w-full flex-1 border-0"
                      />
                      <button
                        type="button"
                        onClick={() => setIsZoomed(true)}
                        aria-label={`Buka dokumen ${activeItem.title} layar penuh`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                                   bg-bg-primary/95 text-text-primary border border-border-subtle shadow-md backdrop-blur-sm
                                   hover:border-accent hover:text-accent transition-colors cursor-pointer"
                      >
                        <ZoomIn size={14} className="text-accent" />
                        <span>Buka Layar Penuh</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsZoomed(true)}
                      aria-label={`Perbesar dan zoom sertifikat ${activeItem.title}`}
                      className="group/img relative w-full h-full flex items-center justify-center rounded-2xl bg-white
                                 border border-border-subtle/80 p-3 md:p-4 cursor-zoom-in overflow-hidden
                                 hover:border-accent/50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <img
                        src={activeItem.image}
                        alt={`Sertifikat ${activeItem.title}`}
                        decoding="async"
                        className="w-full max-h-[34vh] sm:max-h-[42vh] lg:max-h-[65vh] object-contain transition-transform duration-500 group-hover/img:scale-[1.02]"
                      />

                      {/* Pill petunjuk zoom */}
                      <span
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                                   bg-bg-primary/95 text-text-primary border border-border-subtle shadow-md backdrop-blur-sm
                                   group-hover/img:border-accent group-hover/img:text-accent transition-colors"
                      >
                        <ZoomIn size={14} className="text-accent" />
                        <span>Klik untuk perbesar &amp; zoom</span>
                      </span>
                    </button>
                  )}
                </div>

                {/* Kolom Kanan: Deskripsi Lengkap & Navigasi */}
                <div className="p-6 md:p-8 flex flex-col justify-between lg:overflow-y-auto">
                  <div>
                    <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-accent mb-2.5 pr-10">
                      <Award size={16} className="shrink-0" />
                      <span>{activeItem.issuer}</span>
                    </div>

                    <h3 className="font-heading font-bold text-xl md:text-2xl lg:text-3xl text-text-primary mb-4 leading-snug">
                      {activeItem.title}
                    </h3>

                    <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-6">
                      {activeItem.description}
                    </p>

                    {activeItem.topics && activeItem.topics.length > 0 && (
                      <div className="mb-6">
                        <p className="text-xs uppercase tracking-wider text-text-secondary font-medium mb-2.5">
                          Kompetensi &amp; Topik
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeItem.topics.map((topic) => (
                            <Chip key={topic}>{topic}</Chip>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Aksi & Navigasi antar kredensial */}
                  <div className="pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                    {activeItem.pdf ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIsZoomed(true)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium
                                     bg-accent text-bg-primary hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          <FileText size={15} />
                          <span>Layar Penuh</span>
                        </button>
                        <a
                          href={activeItem.pdf}
                          download={activeItem.downloadName || true}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs md:text-sm font-medium
                                     border border-border-subtle bg-surface-card text-text-primary
                                     hover:border-accent hover:text-accent transition-colors"
                        >
                          <Download size={15} />
                          <span>Unduh</span>
                        </a>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsZoomed(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs md:text-sm font-medium
                                   bg-accent text-bg-primary hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        <ZoomIn size={15} />
                        <span>Lihat Full &amp; Zoom</span>
                      </button>
                    )}

                    {items.length > 1 && (
                      <div className="flex items-center gap-2 ml-auto">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex(
                              (activeIndex - 1 + items.length) % items.length
                            )
                          }
                          aria-label="Kredensial sebelumnya"
                          className="p-2 rounded-xl border border-border-subtle bg-surface-card text-text-primary
                                     hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <span className="text-xs text-text-secondary tabular-nums min-w-[42px] text-center">
                          {activeIndex + 1} / {items.length}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((activeIndex + 1) % items.length)
                          }
                          aria-label="Kredensial berikutnya"
                          className="p-2 rounded-xl border border-border-subtle bg-surface-card text-text-primary
                                     hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Layer 2: Full-Screen Interactive Zoom Viewer / PDF Viewer */}
            <AnimatePresence>
              {activeItem && isZoomed && (
                activeItem.pdf ? (
                  <motion.div
                    className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Dokumen PDF ${activeItem.title}`}
                    onClick={() => setIsZoomed(false)}
                  >
                    <div
                      className="flex items-center justify-between gap-4 px-4 md:px-8 py-3.5 border-b border-white/10 bg-black/50 text-white"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-[#B89552] font-medium truncate">
                          {activeItem.issuer}
                        </p>
                        <h4 className="font-heading font-semibold text-sm md:text-base truncate">
                          {activeItem.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={activeItem.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-white/15 bg-white/5 hover:bg-white/15 transition-colors"
                        >
                          <ExternalLink size={14} />
                          <span className="hidden sm:inline">Tab Baru</span>
                        </a>
                        <a
                          href={activeItem.pdf}
                          download={activeItem.downloadName || true}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#B89552] text-black hover:opacity-90 transition-opacity"
                        >
                          <Download size={14} />
                          <span>Unduh</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setIsZoomed(false)}
                          aria-label="Tutup tampilan PDF"
                          className="p-2 rounded-lg border border-white/15 bg-white/10 hover:bg-[#B89552] hover:border-[#B89552] hover:text-black transition-colors cursor-pointer"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                    <div
                      className="flex-1 p-3 md:p-6"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <iframe
                        src={activeItem.pdf}
                        title={activeItem.title}
                        className="w-full h-full rounded-xl bg-white border-0"
                      />
                    </div>
                  </motion.div>
                ) : (
                  <ImageZoomViewer
                    item={activeItem}
                    prefersReduced={prefersReduced}
                    onClose={() => setIsZoomed(false)}
                  />
                )
              )}
            </AnimatePresence>
          </>,
          document.body
        )}
    </>
  )
}
