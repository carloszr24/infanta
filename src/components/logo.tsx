import logo from '@/assets/logo.webp'
import { site } from '@/content/site'

export function Logo({ className = '' }: { className?: string }) {
  return <img src={logo} alt={`${site.name}, gluten free`} width={560} height={560} className={className} />
}
