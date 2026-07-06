import { BarChart3, Compass, LineChart, MonitorCog, Radar, Settings2, Wrench } from 'lucide-react'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import Reveal from '../components/Reveal'
import { Band, Card, Container, Eyebrow, Hero, IconBadge, Section, SectionTitle, StatementCard } from '../components/ui'

const DIGITAL_OPS = [
  { icon: MonitorCog, titleEn: 'Terminal Operating System', titleAr: 'نظام تشغيل المحطة', descEn: 'A proprietary TOS supports live monitoring of terminal activities, vessel operations, and cargo movement.', descAr: 'يدعم نظام تشغيل المحطة المملوك للشركة المراقبة اللحظية لأنشطة المحطة وعمليات السفن وحركة البضائع.' },
  { icon: Radar, titleEn: 'Operations Control Center', titleAr: 'مركز التحكم التشغيلي', descEn: 'Centralized monitoring improves coordination, visibility, and response speed.', descAr: 'مراقبة مركزية تحسن التنسيق والرؤية وسرعة الاستجابة.' },
  { icon: BarChart3, titleEn: 'Dashboards & Reporting', titleAr: 'لوحات المتابعة والتقارير', descEn: 'Interactive dashboards transform operational performance into clear management insights.', descAr: 'لوحات تفاعلية تحول الأداء التشغيلي إلى رؤى إدارية واضحة.' },
]

const AI_CARDS = [
  { icon: LineChart, titleEn: 'Predictive Analytics', titleAr: 'التحليلات التنبؤية', descEn: 'Forecasting demand and identifying operational trends before they become bottlenecks.', descAr: 'توقع الطلب ورصد الاتجاهات التشغيلية قبل أن تتحول إلى اختناقات.' },
  { icon: Compass, titleEn: 'Decision Support', titleAr: 'دعم القرار', descEn: 'Helping teams evaluate scenarios and choose data-driven actions.', descAr: 'مساعدة الفرق على تقييم السيناريوهات واختيار إجراءات قائمة على البيانات.' },
  { icon: Settings2, titleEn: 'Smart Planning', titleAr: 'التخطيط الذكي', descEn: 'AI-assisted planning for resources, berth activity, and operational priorities.', descAr: 'تخطيط مدعوم بالذكاء الاصطناعي للموارد وحركة الأرصفة والأولويات التشغيلية.' },
  { icon: Wrench, titleEn: 'Future Maintenance', titleAr: 'الصيانة المستقبلية', descEn: 'Predictive maintenance is part of the future vision to reduce downtime and improve asset reliability.', descAr: 'الصيانة التنبؤية جزء من الرؤية المستقبلية لتقليل التوقف وتحسين اعتمادية الأصول.' },
]

export default function Technology() {
  useDocumentHead({
    title: 'Technology',
    description: 'Sky Ports technology, AI, digital operations, dashboards, analytics, security, and innovation roadmap.',
  })

  return (
    <>
      <Hero image="/assets/sunset-crane.webp" compact>
        <Eyebrow en="Technology" ar="التكنولوجيا" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="Technology driving every operation." ar="التكنولوجيا تقود كل عملية." />
        </h1>
        <p className="mt-6 max-w-[700px] text-lg text-white/70">
          <T
            en="Sky Ports uses digital systems, real-time visibility, analytics, and AI initiatives to improve control, performance, and decision-making."
            ar="تستخدم سكاي بورتس الأنظمة الرقمية والرؤية اللحظية والتحليلات ومبادرات الذكاء الاصطناعي لتحسين التحكم والأداء واتخاذ القرار."
          />
        </p>
      </Hero>

      <Section>
        <Container className="grid items-center gap-[72px] lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <SectionTitle eyebrowEn="Digital Foundation" eyebrowAr="الأساس الرقمي" titleEn="Built for control, scale, and precision." titleAr="مصمم للتحكم والحجم والدقة." />
          </Reveal>
          <Reveal>
            <StatementCard
              textEn="Technology is not an add-on at Sky Ports. It is embedded into the way operations are planned, monitored, reported, and improved. The digital ecosystem supports visibility across cargo movement, vessel activity, fleet performance, and management decision-making."
              textAr="التكنولوجيا ليست إضافة في سكاي بورتس، بل هي جزء أساسي من تخطيط العمليات ومراقبتها وقياسها وتطويرها. تدعم المنظومة الرقمية الرؤية عبر حركة البضائع ونشاط السفن وأداء الأسطول واتخاذ القرارات الإدارية."
            />
          </Reveal>
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="Digital Operations" eyebrowAr="العمليات الرقمية" titleEn="Real-time control across the operation." titleAr="تحكم لحظي عبر العملية التشغيلية." />
          </Reveal>
          <div className="mt-[34px] grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {DIGITAL_OPS.map((item) => (
              <Reveal key={item.titleEn} as={Card}>
                <IconBadge>
                  <item.icon size={20} strokeWidth={2} />
                </IconBadge>
                <h3 className="mb-2.5 text-xl font-bold text-navy">
                  <T en={item.titleEn} ar={item.titleAr} />
                </h3>
                <p className="text-[15px] text-muted">
                  <T en={item.descEn} ar={item.descAr} />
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
                eyebrowEn="Artificial Intelligence"
                eyebrowAr="الذكاء الاصطناعي"
                titleEn="Smarter decisions. Faster operations."
                titleAr="قرارات أذكى. عمليات أسرع."
                descEn="AI is presented as part of Sky Ports' digital transformation journey, supporting practical improvements without overclaiming what has not yet been deployed."
                descAr="يُعرض الذكاء الاصطناعي كجزء من رحلة التحول الرقمي في سكاي بورتس، لدعم تحسينات عملية دون المبالغة في قدرات لم يتم تطبيقها بعد."
              />
            </Reveal>
            <div className="mt-[34px] grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
              {AI_CARDS.map((item) => (
                <Reveal key={item.titleEn} className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-7">
                  <IconBadge light>
                    <item.icon size={20} strokeWidth={2} />
                  </IconBadge>
                  <h3 className="mb-2.5 text-xl font-bold text-white">
                    <T en={item.titleEn} ar={item.titleAr} />
                  </h3>
                  <p className="text-[15px] text-white/65">
                    <T en={item.descEn} ar={item.descAr} />
                  </p>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      </Band>

      <Section>
        <Container className="grid gap-[22px] sm:grid-cols-2">
          <Reveal as={Card}>
            <Eyebrow en="Data & Analytics" ar="البيانات والتحليلات" />
            <h3 className="mb-3 text-2xl font-bold text-navy">
              <T en="Performance made visible." ar="الأداء يصبح مرئياً." />
            </h3>
            <p className="text-[15px] text-muted">
              <T
                en="Business intelligence, executive dashboards, operational KPIs, and real-time reporting help management understand performance and act faster."
                ar="ذكاء الأعمال ولوحات الإدارة ومؤشرات الأداء والتقارير اللحظية تساعد الإدارة على فهم الأداء والتحرك بسرعة."
              />
            </p>
          </Reveal>
          <Reveal as={Card}>
            <Eyebrow en="Security & Infrastructure" ar="الأمن والبنية التحتية" />
            <h3 className="mb-3 text-2xl font-bold text-navy">
              <T en="Reliable and controlled access." ar="وصول موثوق ومنضبط." />
            </h3>
            <p className="text-[15px] text-muted">
              <T
                en="Secure systems, CCTV integration, remote monitoring, access control, and reliable digital infrastructure support operational confidence."
                ar="أنظمة آمنة وتكامل كاميرات المراقبة والمراقبة عن بعد والتحكم في الوصول وبنية رقمية موثوقة تدعم الثقة التشغيلية."
              />
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tight className="bg-soft">
        <Container>
          <Reveal>
            <SectionTitle eyebrowEn="Innovation Roadmap" eyebrowAr="خارطة الابتكار" titleEn="Today to tomorrow." titleAr="من اليوم إلى الغد." />
          </Reveal>
          <div className="mt-[34px] grid gap-[22px] sm:grid-cols-2">
            <Reveal as={Card}>
              <h3 className="mb-3 text-2xl font-bold text-navy">
                <T en="Today" ar="اليوم" />
              </h3>
              <p className="text-[15px] text-muted">
                <T
                  en="Terminal operating systems, real-time monitoring, dashboards, GPS-enabled fleet management, secured remote access, and digital visibility."
                  ar="أنظمة تشغيل المحطات والمراقبة اللحظية ولوحات المتابعة وإدارة الأسطول بالـGPS والوصول الآمن والرؤية الرقمية."
                />
              </p>
            </Reveal>
            <Reveal as={Card}>
              <h3 className="mb-3 text-2xl font-bold text-navy">
                <T en="Tomorrow" ar="الغد" />
              </h3>
              <p className="text-[15px] text-muted">
                <T
                  en="AI-assisted operations, smart automation, predictive logistics, knowledge management, digital twins, and intelligent reporting."
                  ar="عمليات مدعومة بالذكاء الاصطناعي وأتمتة ذكية ولوجستيات تنبؤية وإدارة معرفة وتوائم رقمية وتقارير ذكية."
                />
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  )
}
