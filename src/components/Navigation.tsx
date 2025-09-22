'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavigationProps {
  theme: 'light' | 'dark'
}

export default function Navigation({ theme }: NavigationProps) {
  const pathname = usePathname()
  
  const isLight = theme === 'light'
  
  const navClasses = isLight 
    ? 'bg-white/90 backdrop-blur-sm border-b border-gray-200' 
    : 'bg-black/90 backdrop-blur-sm border-b border-gray-800'
  
  const homeClasses = isLight 
    ? 'text-gray-900 hover:text-gray-600' 
    : 'text-white hover:text-gray-300'
    
  const activeClasses = isLight 
    ? 'text-gray-900 font-medium' 
    : 'text-white font-medium'
    
  const inactiveClasses = isLight 
    ? 'text-gray-500 hover:text-gray-900' 
    : 'text-gray-400 hover:text-white'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${navClasses}`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className={`text-xl font-light transition-colors ${homeClasses}`}>
            ← Home
          </Link>
          <div className="flex space-x-8">
            <Link 
              href="/academic" 
              className={`transition-colors ${
                pathname === '/academic' ? activeClasses : inactiveClasses
              }`}
            >
              Academic
            </Link>
            <Link 
              href="/photography" 
              className={`transition-colors ${
                pathname === '/photography' ? activeClasses : inactiveClasses
              }`}
            >
              Photography
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}