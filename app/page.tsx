"use client"

import Image from 'next/image'
import { useLanguage } from './LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Button from '@/components/Button'
import { BookOpen, Heart, Target } from 'lucide-react'

type Language = 'en' | 'gu' | 'hi'

export default function Home() {
  const { language, setLanguage } = useLanguage()

  const translations = {
    en: {
      heroTitle: 'Empowering Every Child Through Quality Education',
      heroDesc:
        'Sathavaro Foundation transforms lives by providing underprivileged children with access to quality education, school supplies, scholarships, and mentorship programs that create lasting positive change in communities.',
      heroPrimary: 'Support Us',
      heroSecondary: 'Become a Volunteer',
      stats: [
        { value: '5,000+', label: 'Children Helped' },
        { value: '150+', label: 'Schools Supported' },
        { value: '800+', label: 'Scholarships Given' },
        { value: '500+', label: 'Active Volunteers' },
      ],
      approachTitle: 'Our Approach to Education',
      approachDesc:
        'We believe in comprehensive support that goes beyond classroom learning to create sustainable opportunities for underprivileged children.',
      approachCards: [
        {
          title: 'Quality Education',
          description:
            'Providing access to quality learning materials, trained educators, and structured educational programs.',
        },
        {
          title: 'Skill Development',
          description:
            'Equipping children with vocational skills and life skills for sustainable career prospects.',
        },
        {
          title: 'Community Support',
          description:
            'Creating supportive environments and engaging communities in the educational journey of every child.',
        },
      ],
      impactTitle: 'See Our Impact',
      impactDesc:
        'Every child deserves access to quality education. Your support helps us make that happen.',
      impactCards: [
        {
          title: 'Transforming Lives',
          description:
            'From struggling students to scholarship recipients—we have helped transform countless lives through dedicated educational support and mentorship.',
        },
        {
          title: 'Building Communities',
          description:
            'Our programs create ripple effects—educated children become advocates in their communities, inspiring others and creating systemic change.',
        },
        {
          title: 'Sustainable Growth',
          description:
            'By investing in education today, we are building a more equitable tomorrow where every child has the opportunity to reach their full potential.',
        },
        {
          title: 'Your Support Matters',
          description:
            'Whether through donations, volunteering, or spreading awareness, you play a vital role in our mission to empower the next generation.',
        },
      ],
      ctaTitle: 'Join Us in Making a Difference',
      ctaDesc:
        'Whether you want to donate, volunteer, or partner with us, there is a way for you to contribute to our mission of empowering every child through education.',
      ctaPrimary: 'Get Involved Today',
      ctaSecondary: 'Learn More About Us',
    },
    gu: {
      heroTitle: 'ગુણવત્તાવાળા શિક્ષણ દ્વારા દરેક બાળકને સશક્ત બનાવીએ',
      heroDesc:
        'સતાવરો ફાઉન્ડેશન દ્વારા არასમર્થ બાળકોને ગુણવત્તાવાળા શિક્ષણ, શાળાની સામગ્રી, സ്കોલરશિપ અને માર્ગદર્શન કાર્યક્રમોમાં પહોંચ મળે છે, જે સમુદાયમાં લાંબાગાળે સુધારો લાવે છે.',
      heroPrimary: 'અમારો ટેકો આપો',
      heroSecondary: 'સ્વયંસેવક બનો',
      stats: [
        { value: '5,000+', label: 'મદદ પામેલા બાળકો' },
        { value: '150+', label: 'સમર્થિત શાળાઓ' },
        { value: '800+', label: 'આપેલા સ્કોલરશિપ' },
        { value: '500+', label: 'સક્રિય સ્વયંસેવકો' },
      ],
      approachTitle: 'શિક્ષણ માટેNuestro અભિગમ',
      approachDesc:
        'અમે આવા સમഗ്ര સમર્થનમાં વિશ્વાસ રાખીએ છીએ જે વર્ગખંડના શિક્ષણથી આગળ જઈને ગરીબ બાળકો માટે ટકાઉ તકો બનાવે છે.',
      approachCards: [
        {
          title: 'ગુણવત્તાવાળું શિક્ષણ',
          description:
            'ગુણવત્તાવાળી શિક્ષણ સામગ્રી, તાલુત શિક્ષકો અને ગોઠવાયેલ શૈક્ષણિક કાર્યક્રમોનો ઉપયોગ omogo કરવા માટે.',
        },
        {
          title: 'સક્ષમતા વિકાસ',
          description:
            'બાળકોને ટકાઉ carreer શક્યતાઓ માટે વ્યવસાયિક અને જીવન કૌશલ્યોથી સજ્જ કરવું.',
        },
        {
          title: 'સમુદાય સમર્થન',
          description:
            'દરેક બાળકના શિક્ષણમાં સહાયક વાતાવરણ અને સમુદાયને જોડવાનો પ્રયાસ કરવો.',
        },
      ],
      impactTitle: 'અમારા પ્રભાવ જુઓ',
      impactDesc:
        'દરેક બાળકને ગુણવત્તાવાળું શિક્ષણ મેળવવાનો હક છે. તમારો ટેકો આને શક્ય બનાવે છે.',
      impactCards: [
        {
          title: 'જીવન बदलવું',
          description:
            'સઘન મહેનત કરનાર વિદ્યાર્થીઓથી લઈને સ્કોલરશિપ પ્રાપ્ત કરનારાઓ સુધી—અમે સમર્પિત શિક્ષણ સહાય અને માર્ગદર્શન દ્વારા અનંત જીવનને બદલવામાં મદદ કરી છે.',
        },
        {
          title: 'સમુદાયનું નિર્માણ',
          description:
            'અમારા કાર્યક્રમો વણસારો δημιουργ કરે છે—શિક્ષિત બાળકો તેમના સમુદાયમાં વક્તા બને છે અને અન્યને પ્રેરણા આપે છે.',
        },
        {
          title: 'ટકાઉ વૃદ્ધિ',
          description:
            'આજના શિક્ષણમાં રોકાણ કરીને, અમે આવતી કાલ માટે વધુ ન્યાયી ભવિષ્ય બનાવી રહ્યા છીએ.',
        },
        {
          title: 'તમારો ટેકો મહત્વપૂર્ણ છે',
          description:
            'દાન, સ્વયંસેવક થાય અથવા જાગૃતિ ફેલાવશે, તમે અમારી ઉદ્દેશ પર મદદ કરશો.',
        },
      ],
      ctaTitle: 'હમણાં જ ફેરફાર કરવા માટે અમારી સાથે જોડાઓ',
      ctaDesc:
        'તમે દાન, સ્વયંસેવક અથવા ભાગીદાર હોવ તો પણ તમે દરેક બાળકને શિક્ષણ દ્વારા સશક્ત બનાવવા માટે ફાળો આપી શકો છો.',
      ctaPrimary: 'આજે જોડાઓ',
      ctaSecondary: 'અમારા વિશે વધુ জানો',
    },
    hi: {
      heroTitle: 'गुणवत्तापूर्ण शिक्षा के माध्यम से हर बच्चे को सशक्त बनाना',
      heroDesc:
        'सठावरो फाउंडेशन वंचित बच्चों को गुणवत्तापूर्ण शिक्षा, स्कूल सामग्री, छात्रवृत्ति और मार्गदर्शन कार्यक्रमों तक पहुँच प्रदान करके जीवन बदल रहा है, जो समुदायों में दीर्घकालिक सकारात्मक बदलाव लाता है।',
      heroPrimary: 'हमारा समर्थन करें',
      heroSecondary: 'स्वयंसेवक बनें',
      stats: [
        { value: '5,000+', label: 'बच्चों की मदद की गई' },
        { value: '150+', label: 'समर्थित स्कूल' },
        { value: '800+', label: 'दी गई छात्रवृत्तियाँ' },
        { value: '500+', label: 'सक्रिय स्वयंसेवक' },
      ],
      approachTitle: 'शिक्षण के प्रति हमारा दृष्टिकोण',
      approachDesc:
        'हम व्यापक सहायता में विश्वास करते हैं जो कक्षा सीखने से आगे बढ़कर वंचित बच्चों के लिए टिकाऊ अवसर बनाती है।',
      approachCards: [
        {
          title: 'गुणवत्तापूर्ण शिक्षा',
          description:
            'गुणवत्तापूर्ण सीखने की सामग्री, प्रशिक्षित शिक्षकों और संरचित शैक्षिक कार्यक्रमों तक पहुँच प्रदान करना।',
        },
        {
          title: 'कौशल विकास',
          description:
            'बच्चों को टिकाऊ करियर संभावनाओं के लिए व्यावसायिक और जीवन कौशल से सशक्त बनाना।',
        },
        {
          title: 'समुदाय समर्थन',
          description:
            'हर बच्चे की शैक्षिक यात्रा में सहायक वातावरण बनाना और समुदायों को शामिल करना।',
        },
      ],
      impactTitle: 'हमारे प्रभाव को देखें',
      impactDesc:
        'हर बच्चे का गुणवत्तापूर्ण शिक्षा तक पहुँचने का हक है। आपका समर्थन इसे संभव बनाता है।',
      impactCards: [
        {
          title: 'जीवन बदलना',
          description:
            'जुझारू छात्रों से लेकर छात्रवृत्ति प्राप्तकर्ताओं तक—हमने समर्पित शैक्षिक सहायता और मार्गदर्शन के माध्यम से अनगिनत जीवन बदलने में मदद की है।',
        },
        {
          title: 'समुदाय का निर्माण',
          description:
            'हमारे कार्यक्रमों से तरंगें पैदा होती हैं—शिक्षित बच्चे अपने समुदायों में समर्थक बनते हैं और दूसरों को प्रेरित करते हैं।',
        },
        {
          title: 'टिकाऊ विकास',
          description:
            'आज शिक्षा में निवेश करके, हम एक अधिक न्यायसंगत कल बना रहे हैं जहां हर बच्चे को अपने पूरे potentiel तक पहुँचने का मौका मिले।',
        },
        {
          title: 'आपका समर्थन महत्वपूर्ण है',
          description:
            'चाहे दान, स्वयंसेवा या जानकारी फैलाना हो, आप हमारे मिशन में महत्वपूर्ण भूमिका निभाते हैं।',
        },
      ],
      ctaTitle: 'आइए बदलाव लाने में साथ दें',
      ctaDesc:
        'चाहे आप दान करना चाहें, स्वयंसेवक बनना चाहें या हमारे साथ साझेदारी करना चाहें, आपके पास हमारे मिशन में योगदान देने का रास्ता है।',
      ctaPrimary: 'आज शामिल हों',
      ctaSecondary: 'हमारे बारे में अधिक जानें',
    },
  }

  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(/hero-bg.png)',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/40" />

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white py-20">
            <div className="mb-8 inline-block">
              <Image
                src="/image1.png"
                alt="Sathavaro Foundation"
                width={150}
                height={150}
                className="h-24 w-auto mx-auto"
                priority
              />
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              {content.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-12 leading-relaxed max-w-3xl mx-auto">
              {content.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary">
                {content.heroPrimary}
              </Button>
              <Button href="/volunteer" variant="secondary">
                {content.heroSecondary}
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {content.stats.map((stat, index) => (
                <div key={`${stat.label}-${index}`} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-secondary">{stat.value}</div>
                  <p className="text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-center mb-4">{content.approachTitle}</h2>
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">{content.approachDesc}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.approachCards.map((card, index) => (
                <div key={`${card.title}-${index}`} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    {index === 0 ? (
                      <BookOpen className="w-8 h-8 text-primary" />
                    ) : index === 1 ? (
                      <Target className="w-8 h-8 text-primary" />
                    ) : (
                      <Heart className="w-8 h-8 text-primary" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{card.title}</h3>
                  <p className="text-gray-600">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative py-20 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/impact-bg.png)',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-linear-to-r from-black/80 to-black/60" />
          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold text-white text-center mb-4">{content.impactTitle}</h2>
            <p className="text-center text-gray-200 max-w-3xl mx-auto mb-16">{content.impactDesc}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-white">
              {content.impactCards.map((card, index) => (
                <div key={`${card.title}-${index}`} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary text-gray-900">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-6">{content.ctaTitle}</h2>
            <p className="text-lg mb-10 max-w-2xl mx-auto">{content.ctaDesc}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary">
                {content.ctaPrimary}
              </Button>
              <Button href="/about" variant="secondary">
                {content.ctaSecondary}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
