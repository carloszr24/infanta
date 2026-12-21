/** Filete dorado con las tres hojas del logo. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <span className={`flex items-center justify-center gap-3 text-gold ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-60" />
      <svg viewBox="0 0 24 16" className="h-3.5 w-5 fill-current">
        <path d="M12 0c2.6 3.4 2.6 7.6 0 12C9.4 7.6 9.4 3.4 12 0ZM2 5c4 .2 7 2.6 8 7.6C5.600 13 3 10 2 5Zm20 0c-1 5-3.600 8-8 7.6 1-5 4-7.400 8-7.600Z" />
      </svg>
      <span className="h-px w-16 bg-current opacity-60" />
    </span>
  )
}
