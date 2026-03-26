interface TagProps {
  label: string
  className?: string
}

export default function Tag({ label, className = '' }: TagProps) {
  return (
    <span
      className={`inline-block px-3 py-1 text-xs font-body font-semibold uppercase tracking-wider rounded-full border border-primary text-primary ${className}`}
    >
      {label}
    </span>
  )
}
