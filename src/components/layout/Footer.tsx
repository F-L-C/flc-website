import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-[#0f1f21] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Image src="/flc-logo-removebg.png" alt="FLC logo" width={36} height={36} />
            <span className="font-heading text-xl font-semibold">Foreign Language Club</span>
          </div>
          <p className="text-sm text-white/70">To Foster Lifelong Passion For Language Learning</p>
          <p className="text-xs text-white/50 mt-1">MIT Academy of Engineering, Alandi</p>
        </div>

        {/* Nav Links */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              ['/', 'Home'],
              ['/about', 'About'],
              ['/languages', 'Languages'],
              ['/classes', 'Classes'],
              ['/articles', 'Articles'],
              ['/members', 'Members'],
              ['/timeline', 'Timeline'],
              ['/events', 'Events'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-white/70 hover:text-white transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social + Store */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-white/50 mb-4">
            Connect
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" aria-label="FLC on Instagram" className="text-white/70 hover:text-white transition-colors flex items-center gap-2">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" aria-label="FLC on LinkedIn" className="text-white/70 hover:text-white transition-colors flex items-center gap-2">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" aria-label="FLC Online Store" className="text-white/70 hover:text-white transition-colors flex items-center gap-2">
                Online Store
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 text-center py-4 text-xs text-white/40">
        © {new Date().getFullYear()} Foreign Language Club, MITAOE. All rights reserved.
      </div>
    </footer>
  )
}
