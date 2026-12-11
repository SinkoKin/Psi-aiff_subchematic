type IconProps = { className?: string }

export function PsiMark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 40" fill="none" aria-hidden="true" focusable="false">
      <path d="M16 3v34" stroke="currentColor" strokeWidth="3.2" />
      <path
        d="M5 5v10.5C5 25.2 9.9 31 16 31s11-5.8 11-15.5V5"
        stroke="currentColor"
        strokeWidth="3.2"
      />
    </svg>
  )
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2v12M3.5 9.5 8 14l4.5-4.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function Play({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 2.5 13 8l-9 5.5V2.5Z" fill="currentColor" />
    </svg>
  )
}

export function Pause({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
    </svg>
  )
}

export function Close({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m2.5 2.5 11 11m0-11-11 11" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function Plus({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function ChevronLeft({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export function ChevronRight({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
