'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

// Sample photo data - replace with your actual photos
const photos = [
  {
    id: 1,
    title: 'Urban Landscape',
    src: 'https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=800&q=80',
    description: 'City skyline during golden hour',
    category: 'Urban'
  },
  {
    id: 2,
    title: 'Portrait Study',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    description: 'Black and white portrait series',
    category: 'Portrait'
  },
  {
    id: 3,
    title: 'Nature Scene',
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    description: 'Morning mist over mountains',
    category: 'Nature'
  },
  {
    id: 4,
    title: 'Street Photography',
    src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
    description: 'Candid moments in the city',
    category: 'Street'
  },
  {
    id: 5,
    title: 'Architectural Detail',
    src: 'https://images.unsplash.com/photo-1511818966892-d612672f90cd?w=800&q=80',
    description: 'Modern building abstracts',
    category: 'Architecture'
  },
  {
    id: 6,
    title: 'Natural Light',
    src: 'https://images.unsplash.com/photo-1502780402662-acc01917522e?w=800&q=80',
    description: 'Playing with shadows and light',
    category: 'Abstract'
  }
]

const categories = ['All', 'Urban', 'Portrait', 'Nature', 'Street', 'Architecture', 'Abstract']

export default function PhotographyPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPhoto, setSelectedPhoto] = useState<typeof photos[0] | null>(null)

  const filteredPhotos = selectedCategory === 'All' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory)

  return (
    <div className="min-h-screen bg-black photo-theme">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-xl font-light text-white hover:text-gray-300 transition-colors">
              ← Home
            </Link>
            <div className="flex space-x-8">
              <Link 
                href="/academic" 
                className="text-gray-400 hover:text-white transition-colors"
              >
                Academic
              </Link>
              <span className="text-white font-medium">Photography</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Hero Section */}
          <section className="py-16 text-center">
            <h1 className="text-5xl md:text-6xl font-light text-white mb-8">
              Photography
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A curated collection of moments captured through light and shadow, 
              exploring the intersection of art, emotion, and technical precision.
            </p>
          </section>

          {/* Category Filter */}
          <section className="py-8 border-b border-gray-800">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-white text-black border-white'
                      : 'bg-transparent text-gray-400 border-gray-600 hover:text-white hover:border-gray-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          {/* Photo Gallery */}
          <section className="py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group cursor-pointer"
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <div className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="text-white font-medium mb-1">{photo.title}</h3>
                      <p className="text-gray-300 text-sm">{photo.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section className="py-16 border-t border-gray-800">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-light text-white mb-8">About My Photography</h2>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                My photographic journey began with a fascination for capturing the fleeting moments 
                that define our daily experiences. Through my lens, I explore themes of urban life, 
                human connection, and the interplay between natural and artificial environments.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                Each photograph is an attempt to freeze time and emotion, creating a visual narrative 
                that speaks to the complexity and beauty of our world. I work primarily with 
                available light, seeking authentic moments that reveal deeper truths about our 
                shared human experience.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <h3 className="text-xl font-medium text-white mb-3">Equipment</h3>
                  <p className="text-gray-400">Canon EOS R6 Mark II<br />Various prime lenses<br />Natural light focus</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-medium text-white mb-3">Style</h3>
                  <p className="text-gray-400">Documentary approach<br />Candid moments<br />Emotional storytelling</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-medium text-white mb-3">Exhibitions</h3>
                  <p className="text-gray-400">Local gallery shows<br />Online collections<br />Photography workshops</p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section className="py-12 border-t border-gray-800">
            <div className="text-center">
              <h2 className="text-3xl font-light text-white mb-8">Get In Touch</h2>
              <p className="text-lg text-gray-300 mb-8">
                Interested in prints, collaborations, or just want to discuss photography?
              </p>
              <div className="flex justify-center space-x-8">
                <a href="mailto:photography@yourdomain.com" className="text-gray-400 hover:text-white transition-colors">
                  Email
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Flickr
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Photo Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="max-w-4xl max-h-full flex flex-col">
            <div className="relative flex-1 min-h-0">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 80vw"
              />
            </div>
            <div className="pt-6 text-center">
              <h3 className="text-white text-xl font-medium mb-2">{selectedPhoto.title}</h3>
              <p className="text-gray-300">{selectedPhoto.description}</p>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="mt-4 text-gray-400 hover:text-white transition-colors"
              >
                Close ×
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}