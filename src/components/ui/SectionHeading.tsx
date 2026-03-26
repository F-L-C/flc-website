interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({ title, subtitle, centered = false, className = '' }: SectionHeadingProps) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-dark">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 font-body text-text-dark/60 text-lg">{subtitle}</p>
      )}
      <div className={`mt-4 h-1 w-16 bg-primary rounded-full ${centered ? 'mx-auto' : ''}`} />
    </div>
  )
}
