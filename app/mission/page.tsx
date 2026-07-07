'use client'

import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import IconCard from '@/components/IconCard'
import { Users, BookOpen, Gift, Lightbulb } from 'lucide-react'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, any> = {
  en: {
    title: 'Our Mission',
    description: 'We are dedicated to transforming the lives of underprivileged children through accessible, quality education and comprehensive support systems that empower them to reach their full potential.',
    points: [
      { title: 'Support Underprivileged Children', description: 'We focus on providing educational support to children from low-income families who lack access to quality learning resources.' },
      { title: 'Promote Quality Education', description: 'We partner with schools and educators to ensure every child receives education that develops critical thinking and life skills.' },
      { title: 'Provide School Supplies', description: 'From books to uniforms to stationery, we ensure no child is left behind due to lack of educational materials.' },
      { title: 'Encourage Equal Learning Opportunities', description: 'We believe in breaking barriers and creating pathways for every child to succeed regardless of their background.' },
    ],
  },
  gu: {
    title: 'અમારી મિશન',
    description: 'અમે અનાટે બાળકોના જીવનને ઍક્સેસિબલ, ગુણવત્તાવાળા શિક્ષણ અને તમામ સહાય પ્રણાલીઓ દ્વારા બદલવા માટે પ્રતિબદ્ધ છીએ જે તેમને તેમની પૂર્ણ ક્ષમતા સુધી પહોંચવામાં સશક્ત બનાવે છે.',
    points: [
      { title: 'અનાટે બાળકોને સહાય', description: 'અમે ઓછા આવકવાળા પરિવારોના બાળકોને શિક્ષણ માટે સહાય પ્રદાન કરીએ છીએ જેમને ગુણવત્તાવાળાં પાઠ્યપુસ્તકો અને સંસાધનોની જરૂર હોય છે.' },
      { title: 'ગુણવત્તાવાળું શિક્ષણ પ્રોત્સાહિત કરવું', description: 'અમે શાળાઓ અને શિક્ષકો સાથે ભાગીદારી કરીએ છીએ જેથી દરેક બાળકને વિચારશીલતા અને જીવન કૌશલ્ય વિકસાવતો શિક્ષણ મળે.' },
      { title: 'શાળાની સામગ્રી પ્રદાન કરવી', description: 'પુસ્તકો, યુનિફોર્મ અને સ્ટેશનરીથી અમે ખાતરી કરીએ છીએ કે કોઈપણ બાળક સામગ્રીની કમીને કારણે પાછળમાં ન રહે.' },
      { title: 'સમાન શીખવાની તકોને નેમવા', description: 'અમે અવરોધોને તોડી સઇને દરેક બાળક માટે સફળતાના માર્ગ બનાવીએ છીએ.' },
    ],
  },
  hi: {
    title: 'हमारा मिशन',
    description: 'हम वंचित बच्चों का जीवन सुलभ, गुणवत्तापूर्ण शिक्षा और व्यापक सहायता प्रणालियों के माध्यम से बदलने के लिए समर्पित हैं जो उन्हें अपनी पूरी क्षमता तक पहुंचने के लिए सशक्त बनाती हैं।',
    points: [
      { title: 'वंचित बच्चों का समर्थन', description: 'हम उन बच्चों को शैक्षिक सहायता प्रदान करते हैं जिनके पास गुणवत्तापूर्ण सीखने के संसाधनों की कमी है।' },
      { title: 'गुणवत्तापूर्ण शिक्षा को बढ़ावा देना', description: 'हम स्कूलों और शिक्षकों के साथ साझेदारी करते हैं ताकि हर बच्चे को ऐसी शिक्षा मिले जो महत्वपूर्ण सोच और जीवन कौशल विकसित करे।' },
      { title: 'शैक्षिक सामग्री प्रदान करना', description: 'किताबों से लेकर वर्दी तक, हम सुनिश्चित करते हैं कि कोई बच्चा सामग्री की कमी के कारण पीछे न रह जाए।' },
      { title: 'समान सीखने के अवसर', description: 'हम बाधाओं को तोड़ने और हर बच्चे के लिए सफलता के मार्ग बनाने में विश्वास रखते हैं।' },
    ],
  },
}

export default function Mission() {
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.points.map((point: any, index: number) => (
                <IconCard
                  key={index}
                  icon={index === 0 ? <Users className="w-10 h-10" /> : index === 1 ? <BookOpen className="w-10 h-10" /> : index === 2 ? <Gift className="w-10 h-10" /> : <Lightbulb className="w-10 h-10" />}
                  title={point.title}
                  description={point.description}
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
