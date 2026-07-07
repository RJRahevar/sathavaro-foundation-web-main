'use client'

import Image from 'next/image'
import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, {
  heroTitle: string
  heroDescription: string
  leadershipTitle: string
  leadershipDescription: string
  advisoryTitle: string
  advisoryDescription: string
  valuesTitle: string
  values: Array<{ title: string; description: string }>
  teamTitle: string
  teamDescription: string
  teamMembers: Array<{ name: string; role: string; bio: string; image: string }>
  ctaTitle: string
  ctaText: string
  ctaButton: string
  contactButton: string
}> = {
  en: {
    heroTitle: 'Meet Our Team',
    heroDescription: "The dedicated individuals behind Sathavaro Foundation's mission to empower every child through quality education.",
    leadershipTitle: 'Our Leadership Team',
    leadershipDescription: 'Each team member brings unique expertise and a shared commitment to transforming lives through education.',
    advisoryTitle: 'Advisory Board',
    advisoryDescription: 'We are guided by experienced advisors from education, social work, and community development.',
    valuesTitle: 'What Drives Us',
    values: [
      { title: 'Passion for Education', description: 'We believe education is the foundation for breaking the cycle of poverty and creating opportunity.' },
      { title: 'Integrity & Transparency', description: 'We maintain high standards of accountability in how every contribution is used.' },
      { title: 'Collaborative Spirit', description: 'We work together with communities, schools, and partners to create lasting impact.' },
    ],
    teamTitle: 'Meet Our Team',
    teamDescription: 'Our talented team combines experience, care, and commitment to support every child.',
    teamMembers: [
      { name: 'Anita Patel', role: 'Founder & Director', bio: 'Leading strategy and community partnerships.', image: '/placeholder-user.jpg' },
      { name: 'Ravi Sharma', role: 'Program Lead', bio: 'Designing education and mentorship programs.', image: '/placeholder-user.jpg' },
      { name: 'Priya Desai', role: 'Community Coordinator', bio: 'Building trust with families and schools.', image: '/placeholder-user.jpg' },
    ],
    ctaTitle: 'Interested in Joining Us?',
    ctaText: 'We are always looking for caring individuals who want to support our mission through volunteering, partnership, or outreach.',
    ctaButton: 'Get in Touch',
    contactButton: 'Contact',
  },
  gu: {
    heroTitle: 'અમારી ટીમને મળો',
    heroDescription: 'સતાવરો ફાઉન્ડેશનની મિશનને આગળ વધારતા લોકો દરેક બાળકને ગુણવત્તાવાળું શિક્ષણ આપવાની દિશામાં કાર્ય કરે છે.',
    leadershipTitle: 'અમારી લીડરશિપ ટીમ',
    leadershipDescription: 'દરેક સભ્ય પાસે અનોખો અનુભવ છે અને તેઓ શિક્ષણ દ્વારા જીવન બદલવા માટે પ્રતિબદ્ધ છે.',
    advisoryTitle: 'સલાહકાર બોર્ડ',
    advisoryDescription: 'અમે શિક્ષણ, સામાજિક કાર્ય અને સમુદાય વિકાસમાંથી અનુભવી સલાહકારો સાથે માર્ગદર્શન લઇએ છીએ.',
    valuesTitle: 'અમને શું પ્રેરણા આપે છે',
    values: [
      { title: 'શિક્ષણ માટે જુસ્સો', description: 'અમે માનીએ છીએ કે શિક્ષણ ગરીબીનો ચક્ર તોડી શકે છે અને નવી તકો ઉભી કરી શકે છે.' },
      { title: 'પારદર્શિતા અને પ્રામાણિકતા', description: 'અમે દરેક દાન અને ઉપયોગમાં ઊંચા જવાબદારીઓ જાળવી રહ્યા છીએ.' },
      { title: 'સહયોગી ભાવના', description: 'અમે સમુદાયો, શાળાઓ અને ભાગીદારો સાથે મળીને ટકાઉ ફેરફાર લાવવા પર કામ કરીએ છીએ.' },
    ],
    teamTitle: 'અમારી ટીમ સાથે મળો',
    teamDescription: 'અમારી પ્રતિબદ્ધ ટીમ અનુભવ, કાળજી અને સહયોગથી દરેક બાળકને મદદ કરે છે.',
    teamMembers: [
      { name: 'અનિતા પટેલ', role: 'સ્થાપક અને ડિરેક્ટર', bio: 'નીતિ અને સમુદાય ભાગીદારા માટે માર્ગદર્શન.', image: '/placeholder-user.jpg' },
      { name: 'રવિ શર્મા', role: 'કાર્યક્રમ નેતા', bio: 'શિક્ષણ અને માર્ગદર્શન કાર્યક્રમોનું આયોજન કરે છે.', image: '/placeholder-user.jpg' },
      { name: 'પ્રિયા દેસાઈ', role: 'સમુદાય સંયોજક', bio: 'પરિવારો અને શાળાઓ સાથે વિશ્વસનીય બેન્દન બનાવે છે.', image: '/placeholder-user.jpg' },
    ],
    ctaTitle: 'અમારો ભાગ બનવા માંગો છો?',
    ctaText: 'અમે હંમેશા આવનારા લોકોને શોધી રહ્યા છીએ જે સ્વયંસેવી, ભાગીદાર અથવા પ્રેરક બની શકે.',
    ctaButton: 'સંપર્ક કરો',
    contactButton: 'સંપર્ક',
  },
  hi: {
    heroTitle: 'हमारी टीम से मिलें',
    heroDescription: 'सठावरो फाउंडेशन के मिशन को आगे बढ़ाने वाले लोग हर बच्चे को गुणवत्तापूर्ण शिक्षा देने के लिए काम करते हैं।',
    leadershipTitle: 'हमारी नेतृत्व टीम',
    leadershipDescription: 'हर सदस्य अनूठा अनुभव लाता है और शिक्षा के माध्यम से जीवन बदलने के लिए प्रतिबद्ध है.',
    advisoryTitle: 'सलाहकार बोर्ड',
    advisoryDescription: 'हम शिक्षा, सामाजिक कार्य और सामुदायिक विकास के अनुभवी सलाहकारों से मार्गदर्शन लेते हैं.',
    valuesTitle: 'हमें क्या प्रेरित करता है',
    values: [
      { title: 'शिक्षा के प्रति जुनून', description: 'हम मानते हैं कि शिक्षा गरीबी के चक्र को तोड़ सकती है और नए अवसर खोल सकती है.' },
      { title: 'पारदर्शिता और ईमानदारी', description: 'हम प्रत्येक दान के उपयोग में उच्च जिम्मेदारी बनाए रखते हैं.' },
      { title: 'सहयोगी भावना', description: 'हम समुदायों, स्कूलों और भागीदारों के साथ मिलकर टिकाऊ बदलाव लाने पर काम करते हैं.' },
    ],
    teamTitle: 'हमारी टीम से मिलें',
    teamDescription: 'हमारी समर्पित टीम अनुभव, देखभाल, और सहयोग के साथ हर बच्चे की मदद करती है.',
    teamMembers: [
      { name: 'अनिता पटेल', role: 'संस्थापक एवं निदेशक', bio: 'रणनीति और समुदाय भागीदारी का नेतृत्व करती हैं.', image: '/placeholder-user.jpg' },
      { name: 'रवि शर्मा', role: 'कार्यक्रम लीड', bio: 'शिक्षा और मार्गदर्शन कार्यक्रम डिज़ाइन करते हैं.', image: '/placeholder-user.jpg' },
      { name: 'प्रिया देशाई', role: 'समुदाय समन्वयक', bio: 'परिवारों और स्कूलों के साथ विश्वास का निर्माण करती हैं.', image: '/placeholder-user.jpg' },
    ],
    ctaTitle: 'क्या आप हमारे साथ जुड़ना चाहते हैं?',
    ctaText: 'हम हमेशा ऐसे व्यक्ति खोज रहे हैं जो स्वयंसेवा, साझेदारी या समर्थन के माध्यम से योगदान देना चाहते हैं.',
    ctaButton: 'संपर्क करें',
    contactButton: 'संपर्क',
  },
}

export default function Team() {
  const { language } = useLanguage()
  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{content.heroTitle}</h1>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">{content.heroDescription}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {content.values.map((item, index) => (
                <div key={index} className="rounded-3xl border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-bold text-primary mb-4">{item.title}</div>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>

            <section className="mb-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{content.teamTitle}</h2>
                <p className="text-slate-600 max-w-3xl mx-auto mt-4">{content.teamDescription}</p>
              </div>

              <div className="grid gap-8 md:grid-cols-3">
                {content.teamMembers.map((member, index) => (
                  <div key={index} className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow duration-300 bg-white">
                    <div className="relative h-72 w-full">
                      <Image src={member.image} alt={member.name} fill className="object-cover" />
                    </div>
                    <div className="p-8">
                      <h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
                      <p className="text-sm font-medium text-primary mb-4">{member.role}</p>
                      <p className="text-slate-600 leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl bg-primary/5 p-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{content.leadershipTitle}</h2>
                <p className="text-slate-600 leading-relaxed">{content.leadershipDescription}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{content.advisoryTitle}</h2>
                <p className="text-slate-600 leading-relaxed">{content.advisoryDescription}</p>
              </div>
            </div>

            <div className="mt-20 rounded-3xl bg-linear-to-r from-primary to-secondary p-12 text-white">
              <div className="max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{content.ctaTitle}</h2>
                <p className="text-lg leading-relaxed mb-8">{content.ctaText}</p>
                <a href="/contact" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-lg hover:bg-slate-100 transition-colors">
                  {content.ctaButton}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
