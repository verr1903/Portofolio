import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import useReducedMotionSafe from "../../hooks/useReducedMotionSafe"

/**
 * Menghitung jumlah kartu per tampilan berdasarkan lebar layar:
 *  - Desktop (>= 1024px): 3 kartu
 *  - Tablet  (>= 768px): 2 kartu
 *  - Mobile  (<  768px): 1 kartu
 */
function getPerView() {
  if (typeof window === "undefined") return 3
  if (window.innerWidth >= 1024) return 3
  if (window.innerWidth >= 768) return 2
  return 1
}

/**
 * InfiniteCarousel — Carousel 3-kartu (responsif 3 / 2 / 1) dengan panah kiri/kanan,
 * swipe horizontal, indikator titik, dan loop tak terbatas (infinite wrap-around).
 *
 * Props:
 *  - items: array data
 *  - renderItem: (item, realIndex, cloneKey) => ReactNode
 *  - ariaLabel: label aksesibilitas carousel
 */
export default function InfiniteCarousel({
  items = [],
  renderItem,
  ariaLabel = "Carousel",
}) {
  const prefersReduced = useReducedMotionSafe()
  const [perView, setPerView] = useState(getPerView)
  const total = items.length
  const canSlide = total > perView

  // Buffer clone sepanjang `perView` di kiri dan kanan agar wrap mulus tanpa ruang kosong
  const cloneCount = canSlide ? perView : 0
  const [trackIndex, setTrackIndex] = useState(cloneCount)
  const [instant, setInstant] = useState(false)
  const trackRef = useRef(null)
  const swipeStartRef = useRef(null)

  // Sinkronkan jumlah kartu saat ukuran layar berubah
  useEffect(() => {
    const onResize = () => {
      setPerView(getPerView())
    }
    window.addEventListener("resize", onResize, { passive: true })
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // Reset posisi saat `items` atau `cloneCount` berubah
  useEffect(() => {
    setInstant(true)
    setTrackIndex(cloneCount)
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setInstant(false))
    })
    return () => cancelAnimationFrame(raf1)
  }, [total, cloneCount])

  const extendedItems = useMemo(() => {
    if (!canSlide) {
      return items.map((item, idx) => ({
        item,
        realIndex: idx,
        key: `static-${idx}`,
      }))
    }

    const headClones = items.slice(-cloneCount).map((item, idx) => {
      const realIndex = total - cloneCount + idx
      return { item, realIndex, key: `clone-head-${realIndex}-${idx}` }
    })

    const middle = items.map((item, idx) => ({
      item,
      realIndex: idx,
      key: `real-${idx}`,
    }))

    const tailClones = items.slice(0, cloneCount).map((item, idx) => ({
      item,
      realIndex: idx,
      key: `clone-tail-${idx}`,
    }))

    return [...headClones, ...middle, ...tailClones]
  }, [items, canSlide, cloneCount, total])

  // Indeks item pertama yang sedang tampil (0 .. total - 1)
  const activeRealIndex = canSlide
    ? (((trackIndex - cloneCount) % total) + total) % total
    : 0

  const snapSilentlyTo = useCallback((nextIndex) => {
    setInstant(true)
    setTrackIndex(nextIndex)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setInstant(false))
    })
  }, [])

  const goNext = useCallback(() => {
    if (!canSlide) return
    setTrackIndex((prev) => {
      // Cegah melampaui batas clone kanan saat klik sangat cepat
      if (prev >= cloneCount + total) return prev
      return prev + 1
    })
  }, [canSlide, cloneCount, total])

  const goPrev = useCallback(() => {
    if (!canSlide) return
    setTrackIndex((prev) => {
      // Cegah melampaui batas clone kiri saat klik sangat cepat
      if (prev <= 0) return prev
      return prev - 1
    })
  }, [canSlide])

  const goToRealIndex = useCallback(
    (realIdx) => {
      if (!canSlide) return
      setInstant(false)
      setTrackIndex(cloneCount + realIdx)
    },
    [canSlide, cloneCount]
  )

  // Jika berada di area clone setelah transisi selesai, lompat diam-diam ke posisi asli
  const handleTransitionEnd = (e) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return
    if (!canSlide) return

    if (trackIndex >= cloneCount + total) {
      snapSilentlyTo(trackIndex - total)
    } else if (trackIndex < cloneCount) {
      snapSilentlyTo(trackIndex + total)
    }
  }

  // Pastikan tetap tersinkron bila prefersReduced mematikan transisi CSS
  useEffect(() => {
    if (!prefersReduced || !canSlide) return
    if (trackIndex >= cloneCount + total) {
      setTrackIndex(trackIndex - total)
    } else if (trackIndex < cloneCount) {
      setTrackIndex(trackIndex + total)
    }
  }, [prefersReduced, canSlide, trackIndex, cloneCount, total])

  // Gesture swipe horizontal (pointer/touch)
  const handlePointerDown = (e) => {
    if (!canSlide) return
    swipeStartRef.current = { x: e.clientX, y: e.clientY }
  }

  const handlePointerUp = (e) => {
    if (!canSlide || !swipeStartRef.current) return
    const dx = e.clientX - swipeStartRef.current.x
    const dy = e.clientY - swipeStartRef.current.y
    swipeStartRef.current = null

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  // Jika jumlah item <= perView, tampilkan grid statis rapi tanpa kontrol slide
  if (!canSlide) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {items.map((item, idx) => (
          <div key={idx}>{renderItem(item, idx, `static-${idx}`)}</div>
        ))}
      </div>
    )
  }

  const translatePercent = (trackIndex * 100) / perView

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      {/* Tombol panah samping kiri (desktop) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Sebelumnya"
        className="hidden md:flex items-center justify-center w-11 h-11 rounded-full
                   absolute -left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20
                   bg-bg-primary/95 text-text-primary border border-border-subtle shadow-lg backdrop-blur-md
                   hover:border-accent hover:text-accent hover:scale-105 active:scale-95
                   transition-all duration-200 cursor-pointer
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Tombol panah samping kanan (desktop) */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Berikutnya"
        className="hidden md:flex items-center justify-center w-11 h-11 rounded-full
                   absolute -right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20
                   bg-bg-primary/95 text-text-primary border border-border-subtle shadow-lg backdrop-blur-md
                   hover:border-accent hover:text-accent hover:scale-105 active:scale-95
                   transition-all duration-200 cursor-pointer
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <ChevronRight size={20} />
      </button>

      {/* Viewport horizontal (py-4 -my-4 memberi ruang untuk shadow & efek hover lift) */}
      <div
        className="overflow-hidden py-4 -my-4 touch-pan-y"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartRef.current = null
        }}
      >
        <div className="-mx-3">
          <div
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
            className="flex w-full will-change-transform"
            style={{
              transform: `translate3d(-${translatePercent}%, 0, 0)`,
              transition:
                instant || prefersReduced
                  ? "none"
                  : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {extendedItems.map(({ item, realIndex, key }) => (
              <div
                key={key}
                className="shrink-0 px-3 flex"
                style={{ width: `${100 / perView}%` }}
              >
                <div className="w-full flex flex-col">
                  {renderItem(item, realIndex, key)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Kontrol bawah: Panah (mobile) + Dots */}
      <div className="mt-6 md:mt-8 flex items-center justify-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide sebelumnya"
          className="md:hidden flex items-center justify-center w-11 h-11 rounded-full
                     bg-surface-card text-text-primary border border-border-subtle shadow-sm
                     hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Pagination dots */}
        <div className="flex items-center gap-1.5 md:gap-2" role="tablist" aria-label="Pilih slide">
          {items.map((_, idx) => {
            const isActive = idx === activeRealIndex
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1} dari ${total}`}
                onClick={() => goToRealIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-6 md:w-7 bg-accent"
                    : "w-2 bg-text-secondary/25 hover:bg-text-secondary/50"
                }`}
              />
            )
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Slide berikutnya"
          className="md:hidden flex items-center justify-center w-11 h-11 rounded-full
                     bg-surface-card text-text-primary border border-border-subtle shadow-sm
                     hover:border-accent hover:text-accent active:scale-95 transition-all cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
