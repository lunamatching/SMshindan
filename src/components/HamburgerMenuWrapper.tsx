'use client'

import { usePathname } from 'next/navigation'
import HamburgerMenu from './HamburgerMenu'

export default function HamburgerMenuWrapper() {
  const pathname = usePathname()
  if (pathname === '/shindan') return null
  return <HamburgerMenu />
}
