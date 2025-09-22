'use client'

import Link from 'next/link'
import SimpleIcon from '@/components/SimpleIcon'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-xl font-medium text-gray-900">
              Zhen Luo
            </Link>
            <div className="flex space-x-8">
              <Link 
                href="/academic" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Academic
              </Link>
              <Link 
                href="/photography" 
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                Photography
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-8">
            Welcome
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Explore my academic work and photography through two distinct experiences, 
            each designed to showcase different aspects of my interests and expertise.
          </p>
          
          {/* Choice Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Academic Card */}
            <Link href="/academic" className="group">
              <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
                <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h2 className="text-2xl font-medium text-gray-900 mb-4">Academic</h2>
                <p className="text-gray-600 leading-relaxed">
                  Explore my research, publications, and academic achievements in a clean, 
                  minimalist interface focused on content and clarity.
                </p>
              </div>
            </Link>

            {/* Photography Card */}
            <Link href="/photography" className="group">
              <div className="bg-gray-900 p-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-300">
                <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto mb-6 flex items-center justify-center group-hover:bg-gray-700 transition-colors">
                  <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-medium text-white mb-4">Photography</h2>
                <p className="text-gray-300 leading-relaxed">
                  Immerse yourself in a curated collection of photographs with 
                  a dark, gallery-style interface designed for visual impact.
                </p>
              </div>
            </Link>
        
          </div>
        {/* Divider */}
        <div className="my-12 flex items-center justify-center">
            <div className="w-full h-px bg-gray-200" />
        </div>

        {/* External Links */}
        <div className="flex justify-center space-x-8 mt-6">
            {/* LinkedIn */}
            <a
                href="https://www.linkedin.com/in/zhenluo222/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-700 transition-colors"
                aria-label="LinkedIn"
            >
                <SimpleIcon iconName="linkedin" size={24} className="w-6 h-6" />
                {/* <span className="hidden md:inline">LinkedIn</span> */}
            </a>
            {/* X (Twitter) */}
            <a
                href="https://x.com/zhenluo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
                aria-label="X"
            >
                <SimpleIcon iconName="x" size={24} className="w-6 h-6" />
                {/* <span className="hidden md:inline">X</span> */}
            </a>
            {/* GitHub */}
            <a
                href="https://github.com/ZhenLuoLF"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-black transition-colors"
                aria-label="GitHub"
            >
                <SimpleIcon iconName="github" size={24} className="w-6 h-6" />
                {/* <span className="hidden md:inline">GitHub</span> */}
            </a>
            {/* Weibo */}
            <a
                href="https://weibo.com/zhenluo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors"
                aria-label="Weibo"
            >
                <SimpleIcon iconName="sinaweibo" size={24} className="w-6 h-6" />
            </a>
            {/* Instagram */}
            {/* <a
                href="https://www.instagram.com/zhenluo/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-600 hover:text-pink-500 transition-colors"
                aria-label="Instagram"
            >
                <SimpleIcon iconName="instagram" size={24} className="w-6 h-6" />
            </a> */}
        </div>
        </div>
      </main>
    </div>
  )
}