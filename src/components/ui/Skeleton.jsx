/**
 * Skeleton — Placeholder shimmer yang bentuknya bisa diatur.
 *
 * Props:
 *  - width: lebar (default: "100%")
 *  - height: tinggi (default: "1rem")
 *  - borderRadius: radius (default: "8px")
 *  - className: class tambahan
 */
export default function Skeleton({
  width = "100%",
  height = "1rem",
  borderRadius = "8px",
  className = "",
}) {
  return (
    <div
      className={`skeleton-shimmer ${className}`}
      style={{ width, height, borderRadius }}
      aria-hidden="true"
    />
  )
}
