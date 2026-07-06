import { Clock, Leaf, Lightbulb, Scale, Target, TrendingUp, User } from 'lucide-react'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import Reveal from '../components/Reveal'
import { Band, Card, Container, Eyebrow, Hero, IconBadge, Section, SectionTitle, StatementCard } from '../components/ui'

const VALUES = [
  { icon: Target, titleEn: 'Client Centricity', titleAr: 'التركيز على العميل', descEn: 'Every solution is engineered around measurable client outcomes.', descAr: 'كل حل يتم تصميمه حول نتائج ملموسة للعميل.' },
  { icon: TrendingUp, titleEn: 'Operational Excellence', titleAr: 'التميز التشغيلي', descEn: 'Disciplined execution, speed, and consistency across operations.', descAr: 'تنفيذ منضبط وسرعة واتساق عبر العمليات.' },
  { icon: Lightbulb, titleEn: 'Practical Innovation', titleAr: 'الابتكار العملي', descEn: 'Technology and fresh thinking are used to improve everyday ways of working.', descAr: 'نستخدم التكنولوجيا والتفكير الجديد لتطوير طرق العمل اليومية.' },
  { icon: Scale, titleEn: 'Uncompromising Integrity', titleAr: 'النزاهة دون تنازل', descEn: 'Trust is earned through accountability and fair dealings.', descAr: 'الثقة تُكتسب من خلال المساءلة والتعامل العادل.' },
  { icon: Clock, titleEn: 'Precision & Commitment', titleAr: 'الدقة والالتزام', descEn: 'Time is treated as a core operational asset.', descAr: 'نتعامل مع الوقت كأصل تشغيلي أساسي.' },
  { icon: Leaf, titleEn: 'Sustainable Growth', titleAr: 'نمو مستدام', descEn: 'Growth is pursued responsibly with long-term resilience in mind.', descAr: 'نسعى للنمو بمسؤولية وبمنظور طويل الأجل.' },
]

const MILESTONES = [
  { titleEn: 'Local legacy', titleAr: 'إرث محلي', descEn: 'A foundation built around logistics execution and local operational knowledge.', descAr: 'أساس قائم على التنفيذ اللوجستي والخبرة التشغيلية المحلية.' },
  { titleEn: 'East Port Said concession', titleAr: 'امتياز شرق بورسعيد', descEn: 'A turning point that positioned Sky Ports as a major terminal operator with a 30-year concession.', descAr: 'نقطة تحول وضعت سكاي بورتس كمشغل رئيسي للمحطات من خلال امتياز لمدة 30 عاماً.' },
  { titleEn: 'Integrated logistics platform', titleAr: 'منصة لوجستية متكاملة', descEn: 'A model combining terminal operations, inland transport, warehousing, customs, and digital control.', descAr: 'نموذج يجمع تشغيل المحطات والنقل الداخلي والتخزين والجمارك والتحكم الرقمي.' },
  { titleEn: 'Ain Sokhna expansion', titleAr: 'التوسع في العين السخنة', descEn: 'Ain Sokhna Terminal is planned to launch in September 2026 as part of the next stage of port operations growth.', descAr: 'من المخطط إطلاق محطة العين السخنة في سبتمبر 2026 كجزء من المرحلة التالية لنمو عمليات الموانئ.' },
]

export default function About() {
  useDocumentHead({
    title: 'About',
    description: 'About Sky Ports: vision, mission, values, leadership, and corporate profile.',
  })

  return (
    <>
      <Hero image="/assets/brand-crane.webp" compact>
        <Eyebrow en="About Sky Ports" ar="عن سكاي بورتس" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="We lead to redefine what is possible." ar="نقود لنُعيد تعريف الممكن." />
        </h1>
        <p className="mt-6 max-w-[700px] text-lg text-white/70">
          <T
            en="A focused corporate profile built around purpose, execution, and market-shaping logistics capabilities."
            ar="ملف مؤسسي مركز قائم على الهدف والتنفيذ والقدرات اللوجستية المؤثرة في السوق."
          />
        </p>
      </Hero>

      <Section>
        <Container className="grid items-center gap-[72px] lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <SectionTitle
              eyebrowEn="Company Overview"
              eyebrowAr="نبذة عن الشركة"
              titleEn="Egypt's integrated logistics powerhouse."
              titleAr="قوة مصر المتكاملة في الخدمات اللوجستية."
            />
          </Reveal>
          <Reveal>
            <StatementCard
              textEn="Sky Ports is an integrated inland logistics and port management company. Through sustained investment in infrastructure, advanced equipment, digital systems, and operational expertise, the company delivers end-to-end logistics solutions that keep trade moving with confidence."
              textAr="سكاي بورتس شركة متكاملة للخدمات اللوجستية الداخلية وإدارة الموانئ. ومن خلال الاستثمار المستمر في البنية التحتية والمعدات المتقدمة والأنظمة الرقمية والخبرة التشغيلية، تقدم الشركة حلولاً لوجستية شاملة تحافظ على حركة التجارة بثقة."
            />
          </Reveal>
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container className="grid gap-[22px] sm:grid-cols-2">
          <Reveal className="relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl p-8">
            <img src="/assets/vision-bg.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-navy-2/78" />
            <div className="relative">
              <Eyebrow en="Vision" ar="الرؤية" />
              <h3 className="mb-3 text-2xl font-bold text-white">
                <T en="To lead regional logistics." ar="الريادة في قطاع الخدمات اللوجستية بالمنطقة." />
              </h3>
              <p className="text-[15px] text-white/75">
                <T
                  en="To set new benchmarks in innovation and operational excellence, driving sustained growth and positioning Egypt as an undisputed hub of global trade."
                  ar="وضع معايير جديدة في الابتكار والتميز التشغيلي، ودفع النمو المستدام، وترسيخ مكانة مصر كمركز رئيسي للتجارة العالمية."
                />
              </p>
            </div>
          </Reveal>
          <Reveal className="relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl p-8">
            <img src="/assets/mission-bg.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-navy-2/78" />
            <div className="relative">
              <Eyebrow en="Mission" ar="المهمة" />
              <h3 className="mb-3 text-2xl font-bold text-white">
                <T en="High-performance operations." ar="عمليات عالية الأداء." />
              </h3>
              <p className="text-[15px] text-white/75">
                <T
                  en="To provide uncompromising, high-performance operations focused on client success, operational efficiency, and sustained stakeholder value."
                  ar="تقديم عمليات عالية الأداء دون تنازل، تركز على نجاح العملاء والكفاءة التشغيلية والقيمة المستدامة لأصحاب المصلحة."
                />
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="Sky Ports Values" eyebrowAr="قيم سكاي بورتس" titleEn="Values that shape how we operate." titleAr="قيم تشكل طريقة عملنا." />
          </Reveal>
          <div className="mt-[34px] grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value) => (
              <Reveal key={value.titleEn} as={Card}>
                <IconBadge>
                  <value.icon size={20} strokeWidth={2} />
                </IconBadge>
                <h3 className="mb-2.5 text-xl font-bold text-navy">
                  <T en={value.titleEn} ar={value.titleAr} />
                </h3>
                <p className="text-[15px] text-muted">
                  <T en={value.descEn} ar={value.descAr} />
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Band>
        <Section>
          <Container>
            <Reveal>
              <SectionTitle
                light
                eyebrowEn="Leadership"
                eyebrowAr="القيادة"
                titleEn="Leadership built on execution."
                titleAr="قيادة قائمة على التنفيذ."
                descEn="Sky Ports is guided by an experienced management team with deep expertise in port operations, logistics, and technology, steering the company's growth with discipline and a long-term view."
                descAr="تقود سكاي بورتس فريق إدارة ذو خبرة عميقة في تشغيل الموانئ والخدمات اللوجستية والتكنولوجيا، يوجه نمو الشركة بانضباط ورؤية طويلة الأجل."
              />
            </Reveal>
            <Reveal className="mt-[34px] grid items-center gap-[18px] rounded-2xl border border-white/12 bg-white/[0.04] p-[34px] sm:grid-cols-[72px_1fr] rtl:sm:grid-cols-[1fr_72px]">
              <div className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white/10 text-white/80 rtl:sm:order-2">
                <User size={28} strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="mb-1.5 text-xl font-bold text-white">
                  <T en="Guided by experience, accountable for results." ar="بخبرة راسخة ومسؤولية تامة عن النتائج." />
                </h3>
                <p className="text-white/65">
                  <T en="Full leadership profiles will be published here as they are finalized." ar="سيتم نشر السير الذاتية الكاملة لفريق القيادة فور اعتمادها." />
                </p>
              </div>
            </Reveal>
          </Container>
        </Section>
      </Band>

      <Section>
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="Milestones" eyebrowAr="محطات رئيسية" titleEn="A focused path of growth." titleAr="مسار نمو واضح." />
          </Reveal>
          <div className="relative mt-9 grid gap-[18px]">
            <div className="absolute inset-y-2.5 start-[18px] w-0.5 bg-line" />
            {MILESTONES.map((item) => (
              <Reveal key={item.titleEn} className="relative ps-14">
                <span className="absolute start-2 top-[3px] h-[22px] w-[22px] rounded-full border-[5px] border-white bg-brand shadow-[0_0_0_1px_var(--color-line)]" />
                <div className="rounded-2xl border border-line bg-white p-[22px]">
                  <h4 className="mb-1.5 text-lg font-bold text-navy">
                    <T en={item.titleEn} ar={item.titleAr} />
                  </h4>
                  <p className="text-[15px] text-muted">
                    <T en={item.descEn} ar={item.descAr} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
