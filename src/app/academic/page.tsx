'use client'

import Link from 'next/link'

export default function AcademicPage() {
  return (
    <div className="min-h-screen bg-white academic-theme">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-xl font-light text-gray-900 hover:text-gray-600 transition-colors">
              ← Home
            </Link>
            <div className="flex space-x-8">
              <span className="text-gray-900 font-medium">Academic</span>
              <Link 
                href="/photography" 
                className="text-gray-500 hover:text-gray-900 transition-colors"
              >
                Photography
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Hero Section */}
          <section className="py-16">
            <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-8">
              Zhen Luo
            </h1>
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              Trying to be a Ph.D. Candidate in Computer Science
            </p>
            <p className="text-lg text-gray-500 max-w-3xl leading-relaxed">
              Northeastern University | Master&apos;s in Information Systems
            </p>
          </section>

          {/* About Section */}
          <section className="py-12 border-t border-gray-100">
            <h2 className="text-3xl font-light text-gray-900 mb-8">About</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                I am a research assistant at Shanghai Jiao Tong University.
                My research interests broadly lie at the intersection of machine learning, computer vision, natural language processing, and their applications to real-world problems.
                
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                My current work explores perception for robotics, aiming to address fundamental 
                challenges in robotic perception and understanding. I am particularly interested in 
                the integration of visual and linguistic information for improved robot interaction 
                and task performance.
              </p>
              <p className='text-gray-600 leading-relaxed mb-6'>
                I am looking for a Ph.D. position in Computer Science, focusing on robotics, computer vision, or natural language processing.
                <Link href="/contact">Contact me</Link> if you believe I would be a good fit for your research group.
              </p>
            </div>
          </section>

          {/* Education Section */}
          <section className="py-12 border-t border-gray-100">
            <h2 className="text-3xl font-light text-gray-900 mb-8">Education</h2>
            <div className="space-y-8">
              {/* <div className="border-l-2 border-gray-200 pl-6">
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  Ph.D. in Computer Science
                </h3>
                <p className="text-gray-600 mb-2">University Name</p>
                <p className="text-gray-500 text-sm mb-3">Expected 2024</p>
                <p className="text-gray-600 leading-relaxed">
                  Advisor: Prof. [Advisor Name] | Dissertation: [Dissertation Title]
                </p>
              </div> */}
              
              <div className="border-l-2 border-gray-200 pl-6">
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  M.S. in Information Systems
                </h3>
                <p className="text-gray-600 mb-2">Northeastern Universiy</p>
                <p className="text-gray-500 text-sm mb-3">2023</p>
              </div>

              <div className="border-l-2 border-gray-200 pl-6">
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                  B.S. in Computer Science
                </h3>
                <p className="text-gray-600 mb-2">Nanjing University of Posts and Telecommunications</p>
                <p className="text-gray-500 text-sm mb-3">2020</p>
              </div>
            </div>
          </section>

          {/* Research Interests */}
          <section className="py-12 border-t border-gray-100">
            <h2 className="text-3xl font-light text-gray-900 mb-8">Research Interests</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">Primary Areas</h3>
                <ul className="space-y-2">
                  <li className="text-gray-600">• Machine Learning & Deep Learning</li>
                  <li className="text-gray-600">• Computer Vision</li>
                  <li className="text-gray-600">• Natural Language Processing</li>
                  <li className="text-gray-600">• Artificial Intelligence</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">Applications</h3>
                <ul className="space-y-2">
                  <li className="text-gray-600">• Healthcare & Medical Imaging</li>
                  <li className="text-gray-600">• Autonomous Systems</li>
                  <li className="text-gray-600">• Human-Computer Interaction</li>
                  <li className="text-gray-600">• Computational Biology</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Publications */}
          {/* <section className="py-12 border-t border-gray-100">
            <h2 className="text-3xl font-light text-gray-900 mb-8">Selected Publications</h2>
            <div className="space-y-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Paper Title: A Novel Approach to [Research Problem]
                </h3>
                <p className="text-gray-600 mb-3">
                  <strong>Your Name</strong>, Co-Author Name, Another Author
                </p>
                <p className="text-gray-500 mb-3">
                  <em>Conference/Journal Name</em>, 2024
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Brief description of the paper&apos;s contribution and key findings. 
                  This work addresses [problem] by proposing [solution] and demonstrates 
                  [key results].
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">PDF</a>
                  <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">Code</a>
                  <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">Slides</a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  Another Paper: Advanced Methods in [Field]
                </h3>
                <p className="text-gray-600 mb-3">
                  Co-Author Name, <strong>Your Name</strong>, Third Author
                </p>
                <p className="text-gray-500 mb-3">
                  <em>Journal Name</em>, 2023
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Description of this publication&apos;s contributions to the field. 
                  The work presents [methodology] and achieves [results] in [application domain].
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">PDF</a>
                  <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">DOI</a>
                </div>
              </div>
            </div>
          </section> */}

          {/* Contact */}
          <section className="py-12 border-t border-gray-100">
            <h2 className="text-3xl font-light text-gray-900 mb-8">Contact</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">Office</h3>
                <p className="text-gray-600 leading-relaxed">
                  {/* Room XXX, Building Name<br /> */}
                  Global Institute of Future Technology<br />
                  Shanghai Jiao Tong University<br />
                  Shanghai, CN 200240
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-900 mb-4">Digital</h3>
                <div className="space-y-2">
                  <p className="text-gray-600">
                    <a href="mailto:luo.zhe@northeastern.edu" className="hover:text-gray-900 transition-colors">
                      luo.zhe@northeastern.edu
                    </a>
                  </p>
                  <p className="text-gray-600">
                    <a href="#" className="hover:text-gray-900 transition-colors">Google Scholar</a>
                  </p>
                  <p className="text-gray-600">
                    <a href="#" className="hover:text-gray-900 transition-colors">ORCID</a>
                  </p>
                  <p className="text-gray-600">
                    <a href="https://www.linkedin.com/in/zhenluo222/" className="hover:text-gray-900 transition-colors">LinkedIn</a>
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}