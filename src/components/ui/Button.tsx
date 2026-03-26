import Link from 'next/link'

interface ButtonProps {
  href?: string
  onClick?: () => void
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  'aria-label'?: string
}

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const base =
    'relative inline-flex items-center justify-center px-6 py-3 text-sm font-body font-semibold rounded-md transition-colors duration-200 overflow-hidden focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2'
  const variants = {
    primary: 'btn-clip bg-primary text-white hover:bg-accent',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
  }
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
