'use client'

import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import IconCard from '@/components/IconCard'
import { Gift } from 'lucide-react'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, any> = {
  en: {
    title: "Support a Child's Future",
    description: "Your donation directly impacts a child's life. Every rupee contributes to providing education, supplies, scholarships, and support systems that transform futures.",
    button: 'Donate Now',
    sectionTitle: 'Why Your Donation Matters',
    cards: [
      { title: '100% Transparent', description: 'Every rupee is tracked and accounted for. You can see exactly where your donation goes.' },
      { title: 'Direct Impact', description: 'Your contribution directly supports students with supplies, scholarships, and educational programs.' },
      { title: 'Long-term Change', description: 'We focus on sustainable solutions that create lasting positive change in communities.' },
    ],
  },
  gu: {
    title: 'બાળકના ભવિષ્ય માટે સહાય કરો',
    description: 'તમારો દાન સીધો રીતે એક બાળકના જીવન પર પ્રભાવ કરે છે. દરેક રૂપિયા શિક્ષણ, સામગ્રી, સ્કોલરશિપ અને સપોર્ટ સિસ્ટમ માટે મદદરૂપ બને છે.',
    button: 'હવે દાન કરો',
    sectionTitle: 'તમારા દાનનો અર્થ શું છે',
    cards: [
      { title: '100% પારદર્શક', description: 'દરેક રૂપિયા ટ્રેક અને ખાતરી કરવામાં આવે છે. તમે એ જ જોઈ શકો છો કે તમારો દાન ક્યાં જાય છે.' },
      { title: 'સિધો પ્રભાવ', description: 'તમારો યોગદાન વિદ્યાર્થીઓને સામગ્રી, સ્કોલરશિપ અને શૈક્ષણિક કાર્યક્રમો સાથે સીધો સહાય કરે છે.' },
      { title: 'લાંબા ગાળાનો બદલાવ', description: 'અમે સમુદાયમાં સતત સકારાત્મક પરિવર્તન લાવનાર ટકાઉ ઉકેલો પર ફોકસ કરીએ છીએ.' },
    ],
  },
  hi: {
    title: 'एक बच्चे के भविष्य का समर्थन करें',
    description: 'आपका दान सीधे एक बच्चे के जीवन पर असर डालता है। हर रुपया शिक्षा, सामग्री, छात्रवृत्ति और सहायता प्रणालियों के लिए योगदान देता है जो भविष्य बदल सकते हैं।',
    button: 'अब दान करें',
    sectionTitle: 'आपका दान क्यों महत्वपूर्ण है',
    cards: [
      { title: '100% पारदर्शी', description: 'हर रुपया ट्रैक और दर्ज किया जाता है। आप देख सकते हैं कि आपका दान कहाँ जाता है।' },
      { title: 'प्रत्यक्ष प्रभाव', description: 'आपका योगदान छात्रों को सामग्री, छात्रवृत्ति और शैक्षिक कार्यक्रमों के साथ सीधे समर्थन करता है।' },
      { title: 'दीर्घकालिक परिवर्तन', description: 'हम ऐसे टिकाऊ समाधान बनाने पर ध्यान केंद्रित करते हैं जो समुदायों में स्थायी सकारात्मक बदलाव लाएं।' },
    ],
  },
}

export default function Donate() {
  const { language } = useLanguage()
  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{content.title}</h1>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-12">{content.description}</p>
              <Button href="#" variant="primary">{content.button}</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.cards.map((item: any, index: number) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-3xl font-bold text-blue-600 mb-4">{item.title}</div>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">{content.sectionTitle}</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.cards.map((card: any, index: number) => (
                <IconCard
                  key={index}
                  icon={<Gift className="w-10 h-10" />}
                  title={card.title}
                  description={card.description}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
