import { Anchor, Radar, Warehouse } from 'lucide-react'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import Reveal from '../components/Reveal'
import { Band, Container, Eyebrow, Hero, IconBadge, Kpi, Photo, Section, SectionTitle } from '../components/ui'

const TERMINAL_CARDS = [
  { icon: Anchor, titleEn: 'Terminal Operations', titleAr: 'تشغيل المحطات', descEn: 'Vessel line-up management, berthing operations, stevedoring, and cargo handling.', descAr: 'إدارة ترتيب السفن وعمليات الرسو والتفريغ ومناولة البضائع.' },
  { icon: Warehouse, titleEn: 'Storage Capacity', titleAr: 'السعة التخزينية', descEn: '400,000 sqm storage area supporting bulk cargo and operational continuity.', descAr: 'مساحة تخزين 400,000 متر مربع لدعم البضائع السائبة واستمرارية التشغيل.' },
  { icon: Radar, titleEn: 'Digital Monitoring', titleAr: 'المراقبة الرقمية', descEn: 'Semi-automated processes and continuous digital monitoring improve visibility and control.', descAr: 'إجراءات شبه آلية ومراقبة رقمية مستمرة لتحسين الرؤية والتحكم.' },
]

export default function Operations() {
  useDocumentHead({
    title: 'Operations',
    description: 'Sky Ports operations including East Port Said Terminal, Ain Sokhna Terminal, and technology-enabled fleet movement.',
    image: '/assets/east-port-said-terminal.webp',
  })

  return (
    <>
      <Hero image="/assets/east-port-said-terminal.webp" compact>
        <Eyebrow en="Operations" ar="العمليات" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="Strategic infrastructure built for scale." ar="بنية تحتية استراتيجية مصممة للحجم." />
        </h1>
        <p className="mt-6 max-w-[700px] text-lg text-white/70">
          <T
            en="Sky Ports operates critical logistics infrastructure with a focus on speed, control, safety, and end-to-end visibility."
            ar="تدير سكاي بورتس بنية تحتية لوجستية حيوية مع التركيز على السرعة والتحكم والسلامة والرؤية الشاملة."
          />
        </p>
      </Hero>

      <Section>
        <Container className="grid items-stretch gap-[60px] lg:grid-cols-2">
          <Reveal>
            <SectionTitle
              eyebrowEn="East Port Said Terminal"
              eyebrowAr="محطة شرق بورسعيد"
              titleEn="A high-volume terminal operation."
              titleAr="عملية محطات عالية الحجم."
              descEn="The terminal is equipped to handle high-volume cargo with speed and consistency, supported by warehousing, customs facilitation, and continuous digital monitoring."
              descAr="المحطة مجهزة لمناولة كميات كبيرة من البضائع بسرعة واتساق، بدعم من التخزين والتسهيلات الجمركية والمراقبة الرقمية المستمرة."
            />
            <div className="mt-9 grid grid-cols-2 gap-4">
              <Kpi end={30} labelEn="Year concession" labelAr="سنة امتياز" />
              <Kpi end={900} suffix="m" labelEn="Berth length" labelAr="طول الرصيف" />
              <Kpi end={18} suffix=".5m" labelEn="Water depth" labelAr="عمق المياه" />
              <Kpi end={4} labelEn="Simultaneous vessels" labelAr="سفن في نفس الوقت" />
            </div>
          </Reveal>
          <Reveal as={Photo} src="/assets/vessel-loading.webp" alt="Vessel loading at East Port Said Terminal" className="min-h-[320px] h-full" />
        </Container>
      </Section>

      <Band>
        <Section tight>
          <Container className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {TERMINAL_CARDS.map((card) => (
              <Reveal key={card.titleEn} className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-7">
                <IconBadge light>
                  <card.icon size={20} strokeWidth={2} />
                </IconBadge>
                <h3 className="mb-2.5 text-xl font-bold text-white">
                  <T en={card.titleEn} ar={card.titleAr} />
                </h3>
                <p className="text-[15px] text-white/65">
                  <T en={card.descEn} ar={card.descAr} />
                </p>
              </Reveal>
            ))}
          </Container>
        </Section>
      </Band>

      <Section>
        <Container className="grid items-stretch gap-[60px] lg:grid-cols-2">
          <Reveal>
            <SectionTitle
              eyebrowEn="Ain Sokhna Terminal"
              eyebrowAr="محطة العين السخنة"
              titleEn="Launching September 2026."
              titleAr="الإطلاق في سبتمبر 2026."
              descEn="Sky Ports is expanding its port operations with the Ain Sokhna Terminal, positioned to become one of the Red Sea's important gateways with 588 meters of terminal length and 250,000 sqm of storage capacity."
              descAr="تتوسع سكاي بورتس في عمليات الموانئ من خلال محطة العين السخنة، والمقرر أن تصبح إحدى بوابات البحر الأحمر المهمة بطول محطة 588 متراً وسعة تخزين 250,000 متر مربع."
            />
            <div className="mt-9 grid grid-cols-2 gap-4">
              <Kpi end={588} suffix="m" labelEn="Terminal length" labelAr="طول المحطة" />
              <Kpi end={250000} labelEn="SQM storage capacity" labelAr="متر مربع سعة تخزين" />
            </div>
          </Reveal>
          <Reveal as={Photo} src="/assets/ain-sokhna.webp" alt="Ain Sokhna Terminal site" className="min-h-[320px] h-full" />
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container className="grid items-center gap-[60px] lg:grid-cols-2">
          <Reveal>
            <SectionTitle
              eyebrowEn="Transportation Division"
              eyebrowAr="قطاع النقل"
              titleEn="Technology-enabled fleet movement."
              titleAr="حركة أسطول مدعومة بالتكنولوجيا."
              descEn="Sky Ports operates a transportation arm with 130 company-owned trucks, including 105 tippers and 25 flatbeds, supported by GPS tracking, fleet management, alerts, and customer visibility."
              descAr="تدير سكاي بورتس قطاع نقل يضم 130 شاحنة مملوكة للشركة، منها 105 قلابات و25 مقطورة مسطحة، مدعومة بتتبع GPS وإدارة الأسطول والتنبيهات ورؤية العملاء."
            />
          </Reveal>
          <Reveal as={Photo} src="/assets/truck-yard.webp" alt="Sky Ports transportation fleet" className="min-h-[280px]" />
        </Container>
      </Section>
    </>
  )
}
