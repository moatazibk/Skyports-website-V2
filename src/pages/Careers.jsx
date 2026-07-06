import { Building2, Cpu, Settings2 } from 'lucide-react'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import Reveal from '../components/Reveal'
import { Btn, Card, Container, Eyebrow, Hero, IconBadge, Section, SectionTitle } from '../components/ui'
import { CAREERS_URL } from '../lib/nav'

const DEPARTMENTS = [
  { icon: Settings2, titleEn: 'Operations', titleAr: 'العمليات', descEn: 'Terminal, cargo, transport, warehousing, and field operations.', descAr: 'المحطات والبضائع والنقل والتخزين والعمليات الميدانية.' },
  { icon: Cpu, titleEn: 'Technology', titleAr: 'التكنولوجيا', descEn: 'Digital systems, analytics, AI initiatives, and operational visibility.', descAr: 'الأنظمة الرقمية والتحليلات ومبادرات الذكاء الاصطناعي والرؤية التشغيلية.' },
  { icon: Building2, titleEn: 'Corporate', titleAr: 'الإدارات', descEn: 'Commercial, finance, HR, procurement, and support functions.', descAr: 'التجاري والمالي والموارد البشرية والمشتريات ووظائف الدعم.' },
]

export default function Careers() {
  useDocumentHead({
    title: 'Careers',
    description: 'Careers at Sky Ports. Join the team shaping logistics, operations, technology, and port management in Egypt.',
  })

  return (
    <>
      <Hero image="/assets/port-team.webp" compact>
        <Eyebrow en="Careers" ar="الوظائف" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="Build the future of logistics with us." ar="ابنِ مستقبل الخدمات اللوجستية معنا." />
        </h1>
        <p className="mt-6 max-w-[700px] text-lg text-white/70">
          <T
            en="Join the people shaping port operations, transportation, technology, and integrated logistics in Egypt."
            ar="انضم إلى الفريق الذي يشكل مستقبل تشغيل الموانئ والنقل والتكنولوجيا والخدمات اللوجستية المتكاملة في مصر."
          />
        </p>
      </Hero>

      <Section>
        <Container className="grid items-center gap-[72px] lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <SectionTitle
              eyebrowEn="Join Sky Ports"
              eyebrowAr="انضم إلى سكاي بورتس"
              titleEn="A place for operators, engineers, specialists, and builders."
              titleAr="مكان للمشغلين والمهندسين والمتخصصين وصناع المستقبل."
            />
          </Reveal>
          <Reveal>
            <p className="text-muted">
              <T
                en="We are always looking for exceptional people who want to contribute to a company built on operational excellence, discipline, innovation, and client success."
                ar="نبحث دائماً عن أشخاص متميزين يرغبون في المساهمة في شركة قائمة على التميز التشغيلي والانضباط والابتكار ونجاح العملاء."
              />
            </p>
            <Btn href={CAREERS_URL} target="_blank" rel="noopener noreferrer" variant="primary" className="mt-7">
              <T en="View Open Roles" ar="تصفح الوظائف المتاحة" />
            </Btn>
          </Reveal>
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((dept) => (
            <Reveal key={dept.titleEn} as={Card}>
              <IconBadge>
                <dept.icon size={20} strokeWidth={2} />
              </IconBadge>
              <h3 className="mb-2.5 text-xl font-bold text-navy">
                <T en={dept.titleEn} ar={dept.titleAr} />
              </h3>
              <p className="text-[15px] text-muted">
                <T en={dept.descEn} ar={dept.descAr} />
              </p>
            </Reveal>
          ))}
        </Container>
      </Section>
    </>
  )
}
