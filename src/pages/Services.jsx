import { Anchor, Boxes, FileCheck2, MonitorCog, PackageOpen, Ship, Sparkles, Truck, Warehouse } from 'lucide-react'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import Reveal from '../components/Reveal'
import { Card, Container, Eyebrow, Hero, IconBadge, Section, SectionTitle } from '../components/ui'

const PARTNERS = [
  { name: 'Lafarge', logo: '/assets/lafarge-logo.png' },
  { name: 'Suez Steel Co.', logo: '/assets/suez-steel-logo.jpg' },
  { name: 'Heidelberg Materials', logo: '/assets/heidelberg-materials-logo.png' },
  { name: 'El-Arish Cement', logo: '/assets/el-arish-cement-logo.png' },
  { name: 'Misr Beni Suef Cement', logo: '/assets/misr-beni-suef-cement-logo.png' },
  { name: 'Sinai Cement', logo: '/assets/sinai-cement-logo.jpg' },
]

const SERVICES = [
  { icon: Ship, titleEn: 'Vessel Line-Up Management', titleAr: 'إدارة ترتيب السفن', descEn: 'Coordinated planning and operational readiness for efficient vessel handling.', descAr: 'تخطيط منسق وجاهزية تشغيلية لمناولة السفن بكفاءة.' },
  { icon: Anchor, titleEn: 'Berthing Planning', titleAr: 'تخطيط الرسو', descEn: 'Berth planning and terminal coordination that support safer, faster operations.', descAr: 'تخطيط الأرصفة وتنسيق المحطة لدعم عمليات أكثر أماناً وسرعة.' },
  { icon: PackageOpen, titleEn: 'Stevedoring Operations', titleAr: 'عمليات التفريغ والتحميل', descEn: 'Professional handling of vessel cargo with operational discipline and safety focus.', descAr: 'مناولة احترافية لبضائع السفن بانضباط تشغيلي وتركيز على السلامة.' },
  { icon: Boxes, titleEn: 'Cargo Handling & Stockpiling', titleAr: 'مناولة وتكديس البضائع', descEn: 'High-volume cargo handling supported by modern equipment and controlled processes.', descAr: 'مناولة كميات كبيرة من البضائع بدعم من معدات حديثة وإجراءات مضبوطة.' },
  { icon: Warehouse, titleEn: 'Storage & Warehousing', titleAr: 'التخزين والمستودعات', descEn: 'Large storage capacity and warehousing solutions designed for scale.', descAr: 'قدرات تخزينية كبيرة وحلول مستودعات مصممة للحجم.' },
  { icon: Truck, titleEn: 'Transportation', titleAr: 'النقل', descEn: 'Technology-enabled fleet movement supporting inland logistics across key industries.', descAr: 'نقل بري مدعوم بالتكنولوجيا يدعم الخدمات اللوجستية الداخلية عبر قطاعات رئيسية.' },
  { icon: Sparkles, titleEn: 'Value-Added Services', titleAr: 'خدمات ذات قيمة مضافة', descEn: 'Additional support services designed to extend operational value beyond execution.', descAr: 'خدمات دعم إضافية لزيادة القيمة التشغيلية بما يتجاوز التنفيذ.' },
  { icon: FileCheck2, titleEn: 'In-House Customs Clearance', titleAr: 'التخليص الجمركي الداخلي', descEn: 'Customs facilitation integrated with port and cargo operations.', descAr: 'تسهيلات جمركية متكاملة مع عمليات الموانئ والبضائع.' },
  { icon: MonitorCog, titleEn: 'Digital Operations', titleAr: 'العمليات الرقمية', descEn: 'TOS, dashboards, monitoring, and visibility tools supporting operational control.', descAr: 'أنظمة تشغيل المحطات ولوحات المتابعة والمراقبة وأدوات الرؤية التشغيلية لدعم التحكم.' },
]

export default function Services() {
  useDocumentHead({
    title: 'Services',
    description: 'Sky Ports services include terminal operations, cargo handling, warehousing, transportation, customs, and digital operations.',
  })

  return (
    <>
      <Hero image="/assets/cargo-grab.webp" compact>
        <Eyebrow en="Services" ar="الخدمات" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="One ecosystem for trade movement." ar="منظومة واحدة لحركة التجارة." />
        </h1>
        <p className="mt-6 max-w-[700px] text-lg text-white/70">
          <T
            en="Port, cargo, inland transport, warehousing, customs, and digital services designed to work as one seamless operation."
            ar="خدمات الموانئ والبضائع والنقل الداخلي والتخزين والجمارك والخدمات الرقمية مصممة للعمل كعملية واحدة متكاملة."
          />
        </p>
      </Hero>

      <Section>
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="Service Portfolio" eyebrowAr="محفظة الخدمات" titleEn="Integrated from vessel to customer." titleAr="تكامل من السفينة إلى العميل." />
          </Reveal>
          <div className="mt-[34px] grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Reveal key={service.titleEn} as={Card}>
                <IconBadge>
                  <service.icon size={20} strokeWidth={2} />
                </IconBadge>
                <h3 className="mb-2.5 text-xl font-bold text-navy">
                  <T en={service.titleEn} ar={service.titleAr} />
                </h3>
                <p className="text-[15px] text-muted">
                  <T en={service.descEn} ar={service.descAr} />
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrowEn="Partnerships"
              eyebrowAr="الشراكات"
              titleEn="Sky Strategic Partnerships"
              titleAr="شراكات سكاي الاستراتيجية"
              descEn="Trusted by leading industrial producers who rely on Sky Ports to move their cargo with speed and precision."
              descAr="موثوق بنا من قبل كبرى الشركات الصناعية التي تعتمد على سكاي بورتس لنقل بضائعها بسرعة ودقة."
            />
          </Reveal>
          <div className="mt-[34px] grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((partner) => (
              <Reveal
                key={partner.name}
                className="flex h-24 items-center justify-center rounded-2xl border border-line bg-white p-5 grayscale transition-all duration-300 hover:grayscale-0 hover:shadow-lg hover:shadow-navy-2/5"
              >
                <img src={partner.logo} alt={partner.name} loading="lazy" className="max-h-full max-w-full object-contain" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
