'use client'

import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, {
  pageTitle: string
  heroTitle: string
  heroDescription: string
  benefitTitle1: string
  benefitText1: string
  benefitTitle2: string
  benefitText2: string
  benefitTitle3: string
  benefitText3: string
}> = {
  en: {
    pageTitle: 'Join Us as a Volunteer',
    heroTitle: 'Volunteer with Sathavaro Foundation',
    heroDescription: 'Every child deserves a chance to succeed. Your support as a volunteer helps create real impact through education, mentorship, and community support.',
    benefitTitle1: 'Flexible Opportunities',
    benefitText1: 'Choose volunteer activities that fit your schedule and strengths.',
    benefitTitle2: 'Meaningful Impact',
    benefitText2: 'Help children build confidence and access learning resources.',
    benefitTitle3: 'Community Support',
    benefitText3: 'Join a caring team working together for education and growth.',
  },
  gu: {
    pageTitle: 'સ્વયંસેવક તરીકે જોડાઓ',
    heroTitle: 'સતાવરો ફાઉન્ડેશન સાથે સ્વયંસેવક બનો',
    heroDescription: 'દરેક બાળકને સફળ થવાનો મોકો મળવો જોઈએ. સ્વયંસેવક તરીકે તમારું સહકાર શિક્ષણ, માર્ગદર્શન અને સમુદાય સમર્થન દ્વારા વાસ્તવિક અસર બનાવે છે.',
    benefitTitle1: 'લવચીક તક',
    benefitText1: 'તમારા સમય અને શક્તિઓને અનુકૂળ volunteer પ્રવૃત્તિઓ પસંદ કરો.',
    benefitTitle2: 'મહત્વપૂર્ણ અસર',
    benefitText2: 'બાળકોને આત્મવિશ્વાસ અને શિક્ષણ સાધનો પ્રદાન કરવામાં મદદ કરો.',
    benefitTitle3: 'સમુદાય સમર્થન',
    benefitText3: 'શિક્ષણ અને વિકાસ માટે મળીને કાર્ય કરતી ટીમમાં જોડાઓ.',
  },
  hi: {
    pageTitle: 'स्वयंसेवक के रूप में शामिल हों',
    heroTitle: 'सठावरो फाउंडेशन के साथ स्वयंसेवा करें',
    heroDescription: 'हर बच्चे को सफल होने का मौका मिलना चाहिए। स्वयंसेवक के रूप में आपका सहयोग शिक्षा, मार्गदर्शन और सामुदायिक समर्थन के माध्यम से वास्तविक प्रभाव बनाता है।',
    benefitTitle1: 'लचीले अवसर',
    benefitText1: 'अपने समय और कौशल के अनुसार स्वयंसेवा गतिविधियाँ चुनें।',
    benefitTitle2: 'महत्वपूर्ण प्रभाव',
    benefitText2: 'बच्चों को आत्मविश्वास और सीखने के संसाधनों तक पहुँचने में मदद करें।',
    benefitTitle3: 'समुदाय समर्थन',
    benefitText3: 'शिक्षा और विकास के लिए मिलकर काम करने वाली टीम में शामिल हों।',
  },
}

export default function Volunteer() {
  const { language } = useLanguage()
  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{content.pageTitle}</h1>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">{content.heroDescription}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900 mb-3">{content.benefitTitle1}</h2>
                <p className="text-slate-600">{content.benefitText1}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900 mb-3">{content.benefitTitle2}</h2>
                <p className="text-slate-600">{content.benefitText2}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900 mb-3">{content.benefitTitle3}</h2>
                <p className="text-slate-600">{content.benefitText3}</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-3xl p-12">
              <ContactForm fields={['name', 'email', 'phone', 'message']} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
