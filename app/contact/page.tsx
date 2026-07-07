'use client'

import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import { MapPin, Phone, Mail, Send, Heart, Share2, Briefcase } from 'lucide-react'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, any> = {
  en: {
    pageTitle: 'Get in Touch',
    infoTitle: 'Contact Information',
    followTitle: 'Follow Us',
    messageTitle: 'Send us a Message',
    contactInfo: [
      { label: 'Address', value: '123 Education Street, New Delhi, India 110001' },
      { label: 'Phone', value: '+91 (11) 1234-5678' },
      { label: 'Email', value: 'hello@sathavarofoundation.org' },
    ],
  },
  gu: {
    pageTitle: 'સંપર્ક કરો',
    infoTitle: 'સંપર્ક માહિતી',
    followTitle: 'અમારો અનુસરો',
    messageTitle: 'અમને સંદેશ મોકલો',
    contactInfo: [
      { label: 'સરનામું', value: '123 એજ્યુકેશન સ્ટ્રીટ, ન્યૂ દિલ્હી, ભારતમાં 110001' },
      { label: 'ફોન', value: '+91 (11) 1234-5678' },
      { label: 'ઇમેલ', value: 'hello@sathavarofoundation.org' },
    ],
  },
  hi: {
    pageTitle: 'संपर्क करें',
    infoTitle: 'संपर्क जानकारी',
    followTitle: 'हमारा अनुसरण करें',
    messageTitle: 'हमें संदेश भेजें',
    contactInfo: [
      { label: 'पता', value: '123 एजुकेशन स्ट्रीट, नई दिल्ली, भारत 110001' },
      { label: 'फोन', value: '+91 (11) 1234-5678' },
      { label: 'ईमेल', value: 'hello@sathavarofoundation.org' },
    ],
  },
}

const socialLinks = [
  { icon: Send, href: '#', label: 'Facebook' },
  { icon: Heart, href: '#', label: 'Instagram' },
  { icon: Share2, href: '#', label: 'Twitter' },
  { icon: Briefcase, href: '#', label: 'LinkedIn' },
]

export default function Contact() {
  const { language } = useLanguage()
  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-12 text-center">{content.pageTitle}</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-8">{content.infoTitle}</h2>

                <div className="space-y-8 mb-12">
                  {content.contactInfo.map((info: any, index: number) => (
                    <div key={index} className="flex gap-4">
                      <div className="text-blue-600 flex-shrink-0 mt-1">
                        {[<MapPin className="w-6 h-6" key="icon-addr" />, <Phone className="w-6 h-6" key="icon-phone" />, <Mail className="w-6 h-6" key="icon-mail" />][index]}
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">{info.label}</h3>
                        <p className="text-slate-600">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-4">{content.followTitle}</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={index}
                        href={social.href}
                        className="p-3 rounded-full bg-blue-600 text-white hover:bg-green-600 transition-all duration-300 hover:shadow-md"
                        aria-label={social.label}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    )
                  })}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-8">{content.messageTitle}</h2>
                <ContactForm fields={['name', 'email', 'message']} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
