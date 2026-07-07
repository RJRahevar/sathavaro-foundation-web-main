'use client'

import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/app/LanguageProvider'

type Language = 'en' | 'gu' | 'hi'

export default function Navbar() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const onLanguageChange = (value: Language) => {
    setLanguage(value)
  }

  const navLinks: Record<Language, Array<{ label: string; href: string }>> = {
    en: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Mission', href: '/mission' },
      { label: 'Programs', href: '/programs' },
      { label: 'Our Team', href: '/team' },
      { label: 'Volunteer', href: '/volunteer' },
      { label: 'Contact Us', href: '/contact' },
    ],
    gu: [
      { label: 'હોમ', href: '/' },
      { label: 'અમારા વિશે', href: '/about' },
      { label: 'અમારી મિશન', href: '/mission' },
      { label: ' programmes', href: '/programs' },
      { label: 'અમારા ટીમ', href: '/team' },
      { label: 'સ્વયંસેવક', href: '/volunteer' },
      { label: 'સંપર્ક કરો', href: '/contact' },
    ],
    hi: [
      { label: 'होम', href: '/' },
      { label: 'हमारे बारे में', href: '/about' },
      { label: 'हमारा मिशन', href: '/mission' },
      { label: 'कार्यक्रम', href: '/programs' },
      { label: 'हमारी टीम', href: '/team' },
      { label: 'स्वयंसेवक', href: '/volunteer' },
      { label: 'संपर्क करें', href: '/contact' },
    ],
  }

  const actionLabel: Record<Language, string> = {
    en: 'Get Involved',
    gu: 'સાથે જોડાઓ',
    hi: 'शामिल हों',
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md hover:shadow-lg transition-shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/image1.png"
            alt="Sathavaro Foundation Logo"
            width={48}
            height={48}
            className="h-12 w-auto"
            priority
          />
          <div className="hidden sm:flex flex-col">
            <span className="text-sm font-semibold text-slate-900">Sathavaro Foundation</span>
            <span className="text-xs text-slate-500">RG:169343</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks[language].map((link, index) => (
            <Link
              key={`${link.href}-${link.label}-${index}`}
              href={link.href}
              className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <label className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
            <span className="sr-only">Select language</span>
            <select
              value={language}
              onChange={(event) => onLanguageChange(event.target.value as Language)}
              className="bg-transparent text-slate-700 outline-none"
            >
              <option value="en">English</option>
              <option value="gu">ગુજરાતી</option>
              <option value="hi">हिंदी</option>
            </select>
          </label>
          <Link
            href="/contact"
            className="px-6 py-2 bg-primary text-white rounded-full hover:bg-secondary hover:text-gray-900 transition-all duration-300 hover:shadow-lg font-semibold"
          >
            {actionLabel[language]}
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
            <label className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
              <span className="sr-only">Select language</span>
              <select
                value={language}
                onChange={(event) => onLanguageChange(event.target.value as Language)}
                className="w-full bg-transparent text-slate-700 outline-none"
              >
                <option value="en">English</option>
                <option value="gu">ગુજરાતી</option>
                <option value="hi">हिंदी</option>
              </select>
            </label>
            {navLinks[language].map((link, index) => (
              <Link
                key={`${link.href}-${link.label}-${index}`}
                href={link.href}
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="px-6 py-2 bg-primary text-white rounded-full hover:bg-secondary hover:text-gray-900 transition-all duration-300 hover:shadow-lg font-semibold text-center"
              onClick={() => setIsOpen(false)}
            >
              {actionLabel[language]}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
