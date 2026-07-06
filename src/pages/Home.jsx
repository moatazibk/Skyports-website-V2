import { Anchor, Boxes, Gauge, Infinity as InfinityIcon, ShieldCheck, Ship, Truck, Warehouse } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import Reveal from '../components/Reveal'
import { Badge, Btn, Card, Container, Cta, Eyebrow, Hero, IconBadge, Photo, Section, SectionTitle, StatementCard, StatTile } from '../components/ui'

const SERVICE_CARDS = [
  { icon: Anchor, titleEn: 'Terminal Operations', titleAr: 'تشغيل المحطات', descEn: 'Vessel operations, berth planning, stevedoring, and terminal control.', descAr: 'عمليات السفن وتخطيط الأرصفة والتفريغ والتحكم في المحطة.' },
  { icon: Boxes, titleEn: 'Cargo Handling', titleAr: 'مناولة البضائع', descEn: 'High-volume cargo handling, stockpiling, and operational flow.', descAr: 'مناولة كميات كبيرة من البضائع والتكديس وضمان انسيابية التشغيل.' },
  { icon: Truck, titleEn: 'Transportation', titleAr: 'النقل', descEn: 'Technology-enabled fleet operations supporting inland movement.', descAr: 'عمليات أسطول مدعومة بالتكنولوجيا لدعم حركة النقل الداخلي.' },
  { icon: Warehouse, titleEn: 'Warehousing', titleAr: 'التخزين', descEn: 'Storage, warehousing solutions, and value-added services.', descAr: 'حلول التخزين والمستودعات والخدمات ذات القيمة المضافة.' },
]

const PILLARS = [
  { icon: InfinityIcon, titleEn: 'Integrated', titleAr: 'متكاملون', descEn: 'One operational ecosystem designed to reduce fragmentation and improve accountability.', descAr: 'منظومة تشغيل واحدة تقلل التجزئة وتعزز المساءلة.' },
  { icon: ShieldCheck, titleEn: 'Reliable', titleAr: 'موثوقون', descEn: 'Operational excellence supported by infrastructure, process discipline, and experienced teams.', descAr: 'تميز تشغيلي مدعوم بالبنية التحتية والانضباط الإجرائي والخبرة.' },
  { icon: Gauge, titleEn: 'Technology Driven', titleAr: 'مدفوعون بالتكنولوجيا', descEn: 'Digital systems, dashboards, visibility, and AI initiatives supporting smarter operations.', descAr: 'أنظمة رقمية ولوحات متابعة ورؤية تشغيلية ومبادرات ذكاء اصطناعي لدعم عمليات أذكى.' },
]

const OPS_CARDS = [
  { badgeEn: 'East Port Said', badgeAr: 'شرق بورسعيد', titleEn: 'East Port Said Terminal', titleAr: 'محطة شرق بورسعيد', descEn: 'Advanced terminal operations built for scale, speed, and reliability.', descAr: 'عمليات محطات متقدمة مصممة للحجم والسرعة والاعتمادية.' },
  { badgeEn: 'Launching September 2026', badgeAr: 'الإطلاق سبتمبر 2026', titleEn: 'Ain Sokhna Terminal', titleAr: 'محطة العين السخنة', descEn: "Expanding port operations at one of the Red Sea's most important gateways.", descAr: 'توسيع عمليات الموانئ في واحدة من أهم بوابات البحر الأحمر.' },
]

export default function Home() {
  useDocumentHead({
    title: 'Home',
    description: "Sky Ports corporate website: Egypt's National Logistics Champion, integrated logistics, terminal operations, transport, and technology.",
  })

  return (
    <>
      <Hero image="/assets/home-hero.webp">
        <div className="grid items-end gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
          <div>
            <Eyebrow en="Sky Ports" ar="سكاي بورتس" />
            <h1 className="max-w-[820px] text-[clamp(36px,5.5vw,74px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
              <T en="Egypt's National Logistics Champion" ar="البطل الوطني للخدمات اللوجستية في مصر" />
            </h1>
            <p className="mt-4 max-w-[700px] text-lg text-white/70 sm:mt-6">
              <T
                en="Sky Ports delivers integrated logistics, terminal operations, transportation, warehousing, and digital solutions built for speed, reliability, and control."
                ar="تقدم سكاي بورتس حلولاً متكاملة في الخدمات اللوجستية وتشغيل المحطات والنقل والتخزين والحلول الرقمية، مصممة للسرعة والاعتمادية والتحكم."
              />
            </p>
            <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Btn to="/services" variant="primary">
                <T en="Explore Our Services" ar="استكشف خدماتنا" />
              </Btn>
              <Btn to="/contact" variant="secondary">
                <T en="Contact Us" ar="تواصل معنا" />
              </Btn>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:mt-0" aria-label="Sky Ports key capabilities">
            <StatTile end={30} labelEn="Year operational concession" labelAr="سنة امتياز تشغيلي" />
            <StatTile end={900} suffix="m" labelEn="Terminal berth" labelAr="رصيف بحري" />
            <StatTile end={18} suffix=".5m" labelEn="Water depth" labelAr="عمق المياه" />
            <StatTile end={400000} labelEn="SQM storage area" labelAr="متر مربع مساحة تخزين" />
          </div>
        </div>
      </Hero>

      <Section>
        <Container className="grid items-center gap-[72px] lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <SectionTitle
              eyebrowEn="Who We Are"
              eyebrowAr="من نحن"
              titleEn="Integrated logistics with operational discipline."
              titleAr="خدمات لوجستية متكاملة بانضباط تشغيلي."
            />
          </Reveal>
          <Reveal>
            <StatementCard
              textEn="Sky Ports is an integrated inland logistics and port management company focused on strengthening Egypt's role in global trade through disciplined execution, scale, and technology."
              textAr="سكاي بورتس شركة متكاملة لإدارة الخدمات اللوجستية الداخلية والموانئ، تعمل على تعزيز دور مصر في التجارة العالمية من خلال التنفيذ المنضبط والحجم التشغيلي والتكنولوجيا."
            />
            <Btn to="/about" variant="outline" className="mt-[26px]">
              <T en="Learn More" ar="اعرف المزيد" />
            </Btn>
          </Reveal>
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="What We Do" eyebrowAr="ماذا نقدم" titleEn="Built around the movement of trade." titleAr="مصممون حول حركة التجارة." />
          </Reveal>
          <div className="mt-[34px] grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_CARDS.map((card) => (
              <Reveal key={card.titleEn}>
                <Link
                  to="/services"
                  className="block min-h-0 rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lg hover:shadow-navy-2/5 sm:min-h-[210px] sm:p-7"
                >
                  <IconBadge>
                    <card.icon size={20} strokeWidth={2} />
                  </IconBadge>
                  <h3 className="mb-2.5 text-xl font-bold text-navy">
                    <T en={card.titleEn} ar={card.titleAr} />
                  </h3>
                  <p className="text-[15px] text-muted">
                    <T en={card.descEn} ar={card.descAr} />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-[30px]">
            <Btn to="/services" variant="primary">
              <T en="View All Services" ar="عرض كل الخدمات" />
            </Btn>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <Reveal key={pillar.titleEn} as={Card}>
              <IconBadge>
                <pillar.icon size={20} strokeWidth={2} />
              </IconBadge>
              <h3 className="mb-2.5 text-xl font-bold text-navy">
                <T en={pillar.titleEn} ar={pillar.titleAr} />
              </h3>
              <p className="text-[15px] text-muted">
                <T en={pillar.descEn} ar={pillar.descAr} />
              </p>
            </Reveal>
          ))}
        </Container>
      </Section>

      <div className="bg-navy text-white">
        <Section>
          <Container className="grid items-center gap-[60px] lg:grid-cols-2">
            <Reveal>
              <Eyebrow en="Technology" ar="التكنولوجيا" />
              <h2 className="text-[clamp(29px,3.8vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                <T en="Technology that moves logistics." ar="تكنولوجيا تحرك الخدمات اللوجستية." />
              </h2>
              <p className="mt-5 max-w-[520px] text-white/70">
                <T
                  en="From terminal operating systems and real-time dashboards to AI-assisted planning and predictive insights, Sky Ports treats technology as the foundation of operational control."
                  ar="من أنظمة تشغيل المحطات ولوحات المتابعة اللحظية إلى التخطيط المدعوم بالذكاء الاصطناعي والرؤى التنبؤية، تعتبر سكاي بورتس التكنولوجيا أساس التحكم التشغيلي."
                />
              </p>
              <Btn to="/technology" variant="light" className="mt-7">
                <T en="Discover Our Technology" ar="اكتشف التكنولوجيا" />
              </Btn>
            </Reveal>
            <Reveal as={Photo} src="/assets/crane-detail.webp" alt="Sky Ports crane equipment" className="min-h-[280px]" />
          </Container>
        </Section>
      </div>

      <Section>
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="Operations" eyebrowAr="العمليات" titleEn="Strategic gateways. Integrated control." titleAr="بوابات استراتيجية. تحكم متكامل." />
          </Reveal>
          <div className="mt-[34px] grid gap-6 md:grid-cols-2">
            {OPS_CARDS.map((card) => (
              <Reveal key={card.titleEn}>
                <Link to="/operations" className="block rounded-2xl border border-line bg-white p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lg hover:shadow-navy-2/5">
                  <IconBadge>
                    <Ship size={20} strokeWidth={2} />
                  </IconBadge>
                  <Badge>
                    <T en={card.badgeEn} ar={card.badgeAr} />
                  </Badge>
                  <h3 className="text-xl font-bold text-navy sm:text-2xl">
                    <T en={card.titleEn} ar={card.titleAr} />
                  </h3>
                  <p className="mt-2.5 text-muted">
                    <T en={card.descEn} ar={card.descAr} />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tight>
        <Container>
          <Reveal>
            <Cta
              titleEn="Ready to move with Sky Ports?"
              titleAr="جاهز للتحرك مع سكاي بورتس؟"
              descEn="Connect with our team for business inquiries, operations, partnerships, or careers."
              descAr="تواصل مع فريقنا للاستفسارات التجارية أو التشغيلية أو الشراكات أو الوظائف."
              action={
                <Btn to="/contact" variant="light">
                  <T en="Get in Touch" ar="تواصل معنا" />
                </Btn>
              }
            />
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
