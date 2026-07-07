import Image from 'next/image'
import Link from 'next/link'
import { Send, Heart, Share2, Briefcase, GitBranch } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: About */}
          <div>
            <Image
              src="/image1.png"
              alt="Sathavaro Foundation Logo"
              width={48}
              height={48}
              className="h-12 w-auto mb-4"
              priority
            />
            <p className="text-gray-600 text-sm leading-relaxed">
              Empowering children through quality education and sustainable community programs.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Our Team', href: '/team' },
                { label: 'Contact', href: '/contact' },
              ].map((link, index) => (
                <li key={`${link.href}-${link.label}-${index}`}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Programs */}
          <div>
            <h3 className="font-bold text-primary mb-4">Programs</h3>
            <ul className="space-y-2">
              {[
                { label: 'School Supplies', href: '/programs' },
                { label: 'Scholarships', href: '/programs' },
                { label: 'Volunteer', href: '/volunteer' },
              ].map((link, index) => (
                <li key={`${link.href}-${link.label}-${index}`}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div>
            <h3 className="font-bold text-primary mb-4">Connect With Us</h3>
            <div className="flex gap-4">
              {[
                { icon: Send, href: '#', label: 'Facebook' },
                { icon: Heart, href: '#', label: 'Instagram' },
                { icon: Share2, href: '#', label: 'Twitter' },
                { icon: GitBranch, href: 'https://github.com/your-username/sathavaro-foundation-web', label: 'GitHub' },
                { icon: Briefcase, href: '#', label: 'LinkedIn' },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-3 rounded-full bg-primary text-white hover:bg-secondary hover:text-gray-900 transition-all duration-300 hover:shadow-md"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <p className="text-center text-gray-600 text-sm">
            © {currentYear} Sathavaro Foundation. All Rights Reserved. | RG:169343
          </p>
        </div>
      </div>
    </footer>
  )
}
