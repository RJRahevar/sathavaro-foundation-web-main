'use client'

import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import IconCard from '@/components/IconCard'
import { BookOpen, Award, Users, Users2 } from 'lucide-react'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, any> = {
  en: {
    title: 'Our Programs',
    description: 'We offer comprehensive programs designed to support children at every stage of their educational journey.',
    items: [
      { title: 'School Supplies', description: 'Providing books, uniforms, and stationery to children in need, ensuring they have the essential materials for learning.' },
      { title: 'Scholarships', description: 'Funding education for high-potential underprivileged students, removing financial barriers to their academic growth.' },
      { title: 'Learning Support', description: 'Offering tutoring and mentorship programs for struggling students to help them master core subjects and build confidence.' },
      { title: 'Community Education', description: 'Running awareness and literacy programs for families and communities to promote education as a value.' },
    ],
  },
  gu: {
    title: 'અમારા કાર્યક્રમો',
    description: 'અમે એવી વ્યાપક કાર્યક્રમો પ્રદાન કરીએ છીએ જે બાળકોને તેમના શૈક્ષણિક પ્રવાસના દરેક તબક્કામાં સપોર્ટ કરે છે.',
    items: [
      { title: 'શાળાની સામગ્રી', description: 'જરૂરિયાત ધરાવતા બાળકોને પુસ્તકો, યુનિફોર્મ અને સ્ટેશનરી પૂરી કરી અમે તેમને શિક્ષણ માટે જરૂરી સાધનો આપી રહ્યા છીએ.' },
      { title: 'સ્કોલરશિપ', description: 'અમે ઉચ્ચ ક્ષમતાવાળા અનાટે વિદ્યાર્થીઓના શિક્ષણ માટે નાણાકીય અવરોધો દૂર કરીએ છીએ.' },
      { title: 'શિક્ષણ સહાય', description: 'મુશ્કેલ વિદ્યાર્થીઓને ટીચિંગ અને માર્ગદર્શન પ્રદાન કરીએ છીએ જેથી તેઓ વિષયમાં નિપુણતા અને આત્મવિશ્વાસ મેળવે.' },
      { title: 'સમુદાય શિક્ષણ', description: 'અમે પરિવારો અને સમુદાયોને શિક્ષણને મૂલ્ય તરીકે માને તેવા જાગરૂકતા અને સાક્ષરતા કાર્યક્રમો ચલાવીએ છીએ.' },
    ],
  },
  hi: {
    title: 'हमारे कार्यक्रम',
    description: 'हम ऐसे व्यापक कार्यक्रम प्रदान करते हैं जो बच्चों को उनकी शैक्षिक यात्रा के प्रत्येक चरण में समर्थन देते हैं।',
    items: [
      { title: 'स्कूल की सामग्री', description: 'हम जरूरतमंद बच्चों को किताबें, वर्दी और स्टेशनरी उपलब्ध कराकर उन्हें सीखने के आवश्यक संसाधन देते हैं।' },
      { title: 'छात्रवृत्तियाँ', description: 'हम उच्च क्षमता वाले वंचित छात्रों के लिए शिक्षा को वित्तीय बाधाओं से मुक्त करते हैं।' },
      { title: 'शैक्षिक समर्थन', description: 'हम संघर्षरत छात्रों के लिए ट्यूशन और मार्गदर्शन कार्यक्रम प्रदान करते हैं ताकि वे विषयों में आत्मविश्वास से उत्कृष्ट हों।' },
      { title: 'समुदाय शिक्षा', description: 'हम परिवारों और समुदायों के लिए जागरूकता और साक्षरता कार्यक्रम चलाते हैं जो शिक्षा को एक मूल्य के रूप में बढ़ावा देते हैं।' },
    ],
  },
}

export default function Programs() {
  const { language } = useLanguage()
  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{content.title}</h1>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">{content.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {content.items.map((program: any, index: number) => (
                <IconCard
                  key={index}
                  icon={index === 0 ? <BookOpen className="w-10 h-10" /> : index === 1 ? <Award className="w-10 h-10" /> : index === 2 ? <Users className="w-10 h-10" /> : <Users2 className="w-10 h-10" />}
                  title={program.title}
                  description={program.description}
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
