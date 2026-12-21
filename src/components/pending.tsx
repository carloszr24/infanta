/** Marcador visible de un dato que todavía no tenemos. */
export function Pending({ children }: { children: string }) {
  return <span className="pending">Falta: {children}</span>
}

export function PhotoPlaceholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center bg-linear-to-br from-muted to-accent ${className}`}>
      <Pending>{label}</Pending>
    </div>
  )
}
