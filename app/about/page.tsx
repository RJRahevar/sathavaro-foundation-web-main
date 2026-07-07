'use client'

import Image from 'next/image'
import { useLanguage } from '@/app/LanguageProvider'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

type Language = 'en' | 'gu' | 'hi'

const translations: Record<Language, {
  heroTitle: string
  heroDescription: string
  commitmentTitle: string
  commitmentParagraphs: string[]
  valuesTitle: string
  values: Array<{ title: string; description: string }>
  likesTitle: string
  likesDescription: string
  likes: Array<{ quote: string; author: string; role: string }>
  journeyTitle: string
  journeyParagraphs: string[]
}> = {
  en: {
    heroTitle: 'About Us',
    heroDescription: 'Transforming lives through quality education and community empowerment.',
    commitmentTitle: 'Our Commitment to Every Child',
    commitmentParagraphs: [
      'Sathavaro Foundation was founded with a simple yet powerful belief: every child deserves access to quality education, regardless of their economic circumstances. We recognize that education is the most powerful tool to break the cycle of poverty and create lasting positive change in communities.',
      'Our organization was established by a dedicated group of educators, social workers, and community leaders who witnessed firsthand the struggles of underprivileged children. What began as a small initiative has grown into a comprehensive program serving thousands of students across multiple schools and communities.',
      'We are committed to providing not just education, but a holistic support system that includes school supplies, scholarships, tutoring, and mentorship. Our approach is rooted in compassion, transparency, and a deep respect for the dignity and potential of every child we serve.',
    ],
    valuesTitle: 'Our Core Values',
    values: [
      { title: 'Equity & Inclusion', description: 'We believe every child, regardless of background, deserves equal opportunities to learn and thrive.' },
      { title: 'Transparency', description: 'We maintain the highest standards of accountability in how we use every rupee donated.' },
      { title: 'Sustainability', description: 'We focus on creating long-term, sustainable solutions that empower communities.' },
    ],
    likesTitle: 'What People Love About Us',
    likesDescription: 'Supporters and families appreciate our commitment to children, transparency, and community-driven education.',
    likes: [
      { quote: 'Sathavaro Foundation made school possible for my daughter, and the team truly cares.', author: 'Meera Patel', role: 'Parent' },
      { quote: 'Their programs are practical, transparent, and deeply connected to the community.', author: 'Rajesh Kumar', role: 'Volunteer' },
      { quote: 'I trust their leadership and the positive impact they have created in local schools.', author: 'Sunita Joshi', role: 'Donor' },
    ],
    journeyTitle: 'Our Journey',
    journeyParagraphs: [
      'Through the generosity of donors and the dedication of our volunteers, we continue to expand our reach and impact. Every contribution, no matter the size, brings us closer to our vision of a world where all children have equal opportunities to learn, grow, and achieve their dreams.',
      'Today, Sathavaro Foundation operates across multiple regions, touching the lives of thousands of children annually. We work closely with schools, communities, and government agencies to ensure our programs are effective, sustainable, and aligned with local needs and aspirations.',
      'Our success is measured not just in numbers, but in the stories of transformation—children who have overcome obstacles, pursued higher education, and become advocates for change in their own communities.',
    ],
  },
  gu: {
    heroTitle: 'અમારા વિશે',
    heroDescription: 'ગુણવત્તાવાળા શિક્ષણ અને સમુદાય સશક્તિકરણ દ્વારા જીવન બદલવું.',
    commitmentTitle: 'દરેક બાળક પ્રત્યે અમારી પ્રતિબદ્ધતા',
    commitmentParagraphs: [
      'સતાવરો ફાઉન્ડેશનની સ્થાપના આ તેવા મજબૂત વિશ્વાસથી કરવામાં આવી હતી કે દરેક બાળકે ગુણવત્તાવાળા શિક્ષણ સુધી પહોંચવાની હકો ધરાવે છે, ભલે તેની આર્થિક સ્થિતિ જે પણ હોય. અમે માનીએ છીએ કે શિક્ષણ ગરીબીનો ચક્ર તોડી શકે છે અને સમુદાયમાં લાંબા ગાળાના સકારાત્મક પરિવર્તન લાવી શકે છે.',
      'અમારી સંસ્થા શિક્ષકો, સામાજિક કાર્યકરો અને સમુદાય નેતાઓના સમર્પિત જૂથ દ્વારા સ્થાપિત કરવામાં આવી હતી જેમણે ગરીબ બાળકોની મુશ્કેલીઓ firsthand અનુભવેલી છે. એક નાની પહેલ આજે હજારો વિદ્યાર્થીઓની સેવા કરતી વ્યાપક કામગીરીમાં વિકસિત થઈ છે.',
      'અમે માત્ર શિક્ષણ જ નહીં, પરંતુ એક સમગ્ર સમર્થન પ્રણાલી પ્રદાન કરવા માટે પ્રતિબદ્ધ છીએ જેમાં શાળાની સામગ્રી, સ્કોલરશિપ, ટ્યુશન અને માર્ગદર્શન શામેલ છે. અમારી રીત દયાળુતા, પારદર્શિતા અને દરેક બાળકની પ્રતિભા અને મનની કદર પર આધારિત છે.',
    ],
    valuesTitle: 'અમારા મુખ્ય મૂલ્યો',
    values: [
      { title: 'સમાનતા અને સમાવેશ', description: 'અમે માનીએ છીએ કે દરેક બાળક, તેની પૃષ્ઠભૂમિથી પરે, સમાન અભ્યાસ અને વિકાસ તકનો હકદાર છે.' },
      { title: 'પારદર્શિતા', description: 'અમે દરેક રૂપિયા ઉપયોગ માટે ઉચ્ચ જવાબદારી અને પારદર્શિતા જાળવી છીએ.' },
      { title: 'ટકાઉપણું', description: 'અમે લાંબા ગાળાના, ટકાઉ ઉકેલો પર ધ્યાન કેન્દ્રિત કરીએ છીએ જે સમુદાયોને સશક્ત બનાવે છે.' },
    ],
    journeyTitle: 'અમારી યાત્રા',
    journeyParagraphs: [
      'દાનદારોની ઉદારતા અને સ્વયંસેવકોની નિષ્ઠા દ્વારા, અમે પોતાની પહોચ અને પ્રભાવ આગળ વધારી રહ્યા છીએ. દરેક સહાય અમને એવા હેતુ તરફ લઈ જાય છે જ્યાં દરેક બાળકને સમાન શિક્ષણ તક મળે.',
      'આજે, સતાવરો ફાઉન્ડેશન અનેક પ્રદેશોમાં કાર્યક્રમો ચલાવે છે અને હજારો બાળકોના જીવનમાં અસર કરે છે. અમે શાળા, સમુદાય અને સરકારી સંસ્થાઓ સાથે કામ કરીએ છીએ જેથી અમારી પહેલ અસરકારક અને ટકાઉ બને.',
      'અમારી સફળતા માત્ર આંકડાઓ પર આધારિત નથી, પણ પરિવર્તનની વાર્તાઓ પર આધારિત છે—આવા બાળકો જેમણે અడ్డચણો પાર કરી છે, ઉચ્ચ શિક્ષણ સુધી પહોંચ્યા છે અને પોતાના સમુદાયમાં પરિવર્તન લાવવા માટે આગળ આવ્યા છે.',
    ],
  },
  hi: {
    heroTitle: 'हमारे बारे में',
    heroDescription: 'गुणवत्तापूर्ण शिक्षा और सामुदायिक सशक्तिकरण के माध्यम से जीवन बदलना।',
    commitmentTitle: 'हर बच्चे के प्रति हमारी प्रतिबद्धता',
    commitmentParagraphs: [
      'सठावरो फाउंडेशन की स्थापना इस मजबूत विश्वास के साथ की गई थी कि प्रत्येक बच्चे को गुणवत्तापूर्ण शिक्षा तक पहुंचने का अधिकार है, चाहे उसकी आर्थिक स्थिति कैसी भी हो। हम मानते हैं कि शिक्षा गरीबी के चक्र को तोड़ने और समुदायों में दीर्घकालिक सकारात्मक परिवर्तन लाने का सबसे शक्तिशाली साधन है।',
      'हमारी संस्था शिक्षकों, सामाजिक कार्यकर्ताओं और समुदाय के नेताओं के समर्पित समूह द्वारा स्थापित की गई थी जिन्होंने वंचित बच्चों की चुनौतियों को प्रत्यक्ष रूप से देखा। एक छोटी पहल आज हजारों छात्रों की सेवा करने वाले व्यापक कार्यक्रम में बदल चुकी है।',
      'हम केवल शिक्षा ही नहीं, बल्कि एक समग्र समर्थन प्रणाली प्रदान करने के लिए प्रतिबद्ध हैं जिसमें स्कूल की सामग्री, छात्रवृत्तियाँ, ट्यूशन और मेंटरशिप शामिल हैं। हमारा दृष्टिकोण करुणा, पारदर्शिता और प्रत्येक बच्चे की गरिमा तथा क्षमता के प्रति गहरे सम्मान पर आधारित है।',
    ],
    valuesTitle: 'हमारे मुख्य मूल्य',
    values: [
      { title: 'समानता और समावेशन', description: 'हम मानते हैं कि प्रत्येक बच्चे को, उसकी पृष्ठभूमि की परवाह किए बिना, सीखने और विकास करने के समान अवसर मिलने चाहिए।' },
      { title: 'पारदर्शिता', description: 'हम हर रुपये का उपयोग पारदर्शिता और जवाबदेही के साथ सुनिश्चित करते हैं।' },
      { title: 'स्थिरता', description: 'हम दीर्घकालिक टिकाऊ समाधानों पर ध्यान केंद्रित करते हैं जो समुदायों को सशक्त बनाते हैं।' },
    ],
    journeyTitle: 'हमारी यात्रा',
    journeyParagraphs: [
      'दानदाताओं की उदारता और स्वयंसेवकों की प्रतिबद्धता के माध्यम से, हम अपनी पहुंच और प्रभाव को लगातार बढ़ा रहे हैं। हर योगदान हमें उस दृष्टि के करीब ले जाता है जहां सभी बच्चों को समान सीखने के अवसर मिलें।',
      'आज, सठावरो फाउंडेशन कई क्षेत्रों में काम करता है और वार्षिक रूप से हजारों बच्चों के जीवन को प्रभावित करता है। हम यह सुनिश्चित करने के लिए स्कूलों, समुदायों और सरकारी एजेंसियों के साथ मिलकर काम करते हैं कि हमारे कार्यक्रम प्रभावी, टिकाऊ और स्थानीय आवश्यकताओं के अनुरूप हों।',
      'हमारी सफलता केवल आंकड़ों में नहीं, बल्कि परिवर्तन की कहानियों में नापी जाती है—वे बच्चे जो बाधाओं को पार कर चुके हैं, उच्च शिक्षा प्राप्त की है और अपने समुदायों में बदलाव के नेता बन गए हैं।',
    ],
  },
}

export default function About() {
  const { language } = useLanguage()
  const content = translations[language]

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">{content.heroTitle}</h1>
            <p className="text-xl max-w-3xl">{content.heroDescription}</p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              {/* Image */}
              <div className="order-2 lg:order-1">
                <div className="relative h-96 w-full overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/placeholder-user.jpg"
                  alt={content.heroTitle}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 600px, 100vw"
                />
              </div>
              </div>

              {/* Text Content */}
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl font-bold text-primary mb-6">{content.commitmentTitle}</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  {content.commitmentParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="bg-gray-50 rounded-lg p-12 mb-20">
              <h2 className="text-4xl font-bold text-primary mb-12 text-center">{content.valuesTitle}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {content.values.map((value, index) => (
                  <div key={index} className="text-center">
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-primary">{index + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Likes Section */}
            <div className="bg-slate-900 text-white rounded-lg p-12 mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold">{content.likesTitle}</h2>
                <p className="text-slate-300 max-w-3xl mx-auto mt-4">{content.likesDescription}</p>
              </div>
              <div className="grid gap-8 md:grid-cols-3">
                {content.likes.map((item, index) => (
                  <div key={index} className="rounded-3xl bg-slate-800/90 p-8 shadow-lg">
                    <p className="text-lg leading-relaxed mb-6">“{item.quote}”</p>
                    <div>
                      <p className="font-semibold">{item.author}</p>
                      <p className="text-slate-400">{item.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Journey */}
            <div>
              <h2 className="text-4xl font-bold text-primary mb-12 text-center">{content.journeyTitle}</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                {content.journeyParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
