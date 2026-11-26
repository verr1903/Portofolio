/**
 * Chip — Tag kecil untuk menampilkan tech stack.
 *
 * Props:
 *  - children: label teks
 *  - className: class tambahan
 */
export default function Chip({ children, className = "" }) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full
        bg-surface-card border border-border-subtle
        px-3 py-1 text-xs font-medium text-text-secondary
        select-none
        ${className}
      `}
    >
      {children}
    </span>
  )
}
