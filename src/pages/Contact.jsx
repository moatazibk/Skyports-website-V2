import { Mail, MapPin, Phone, Briefcase, Navigation, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useDocumentHead } from '../lib/useDocumentHead'
import { T, useLanguage } from '../context/LanguageContext'
import { SP_CONFIG } from '../lib/config'
import { submitInquiry } from '../lib/contact'
import Reveal from '../components/Reveal'
import { Btn, Card, Container, Eyebrow, Hero, IconBadge, Section, SectionTitle } from '../components/ui'

const inputClass =
  'w-full rounded-2xl border border-line bg-white px-4 py-3.5 outline-none transition-all duration-200 focus:border-brand focus:shadow-[0_0_0_4px_rgba(226,29,42,.08)]'
const inputErrorClass = 'border-brand/60 focus:border-brand'

const INQUIRY_TYPES = [
  { value: '', en: 'Select an inquiry type', ar: 'اختر نوع الاستفسار' },
  { value: 'Business', en: 'Business', ar: 'تجاري' },
  { value: 'Operations', en: 'Operations', ar: 'تشغيلي' },
  { value: 'Careers', en: 'Careers', ar: 'وظائف' },
  { value: 'Other', en: 'Other', ar: 'أخرى' },
]

const EMPTY_FORM = { name: '', company: '', email: '', phone: '', inquiryType: '', message: '' }

function Field({ labelEn, labelAr, error, children }) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-extrabold text-navy">
        <T en={labelEn} ar={labelAr} />
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs font-semibold text-brand">{error}</p>}
    </div>
  )
}

function validate(form, isAr) {
  const errors = {}
  if (!form.name.trim()) errors.name = isAr ? 'يرجى إدخال الاسم بالكامل.' : 'Please enter your full name.'
  if (!form.email.trim()) {
    errors.email = isAr ? 'يرجى إدخال البريد الإلكتروني.' : 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = isAr ? 'صيغة البريد الإلكتروني غير صحيحة.' : 'Please enter a valid email address.'
  }
  if (!form.message.trim()) errors.message = isAr ? 'يرجى كتابة رسالتك.' : 'Please write a short message.'
  return errors
}

function ContactForm() {
  const { isAr } = useLanguage()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function updateField(key) {
    return (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form, isAr)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    submitInquiry(form)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="grid place-items-center gap-4 py-10 text-center">
        <IconBadge>
          <CheckCircle2 size={22} strokeWidth={2} />
        </IconBadge>
        <h3 className="text-xl font-bold text-navy">
          <T en="Thank you." ar="شكرًا لك." />
        </h3>
        <p className="max-w-[380px] text-[15px] text-muted">
          <T
            en="Your inquiry has been received, and our team will contact you shortly."
            ar="تم استلام طلبك، وسيتواصل معك فريقنا في أقرب وقت."
          />
        </p>
        <Btn
          variant="outline"
          onClick={() => {
            setForm(EMPTY_FORM)
            setErrors({})
            setSubmitted(false)
          }}
        >
          <T en="Send another inquiry" ar="إرسال استفسار آخر" />
        </Btn>
      </div>
    )
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field labelEn="Full Name" labelAr="الاسم بالكامل" error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={updateField('name')}
            aria-invalid={Boolean(errors.name)}
            className={`${inputClass} ${errors.name ? inputErrorClass : ''}`}
          />
        </Field>
        <Field labelEn="Company" labelAr="الشركة">
          <input type="text" value={form.company} onChange={updateField('company')} className={inputClass} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field labelEn="Email" labelAr="البريد الإلكتروني" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={updateField('email')}
            aria-invalid={Boolean(errors.email)}
            className={`${inputClass} ${errors.email ? inputErrorClass : ''}`}
          />
        </Field>
        <Field labelEn="Phone" labelAr="الهاتف">
          <input type="tel" value={form.phone} onChange={updateField('phone')} className={inputClass} />
        </Field>
      </div>
      <Field labelEn="Inquiry Type" labelAr="نوع الاستفسار">
        <select value={form.inquiryType} onChange={updateField('inquiryType')} className={inputClass}>
          {INQUIRY_TYPES.map((option) => (
            <option key={option.value} value={option.value}>
              {isAr ? option.ar : option.en}
            </option>
          ))}
        </select>
      </Field>
      <Field labelEn="Message" labelAr="الرسالة" error={errors.message}>
        <textarea
          rows={5}
          value={form.message}
          onChange={updateField('message')}
          aria-invalid={Boolean(errors.message)}
          className={`${inputClass} resize-y ${errors.message ? inputErrorClass : ''}`}
        />
      </Field>
      <Btn type="submit" variant="primary" className="justify-self-start">
        <T en="Submit Inquiry" ar="إرسال الاستفسار" />
      </Btn>
    </form>
  )
}

const INFO_CARDS = [
  {
    icon: MapPin,
    titleEn: 'Address',
    titleAr: 'العنوان',
    content: (
      <>
        {SP_CONFIG.address.line1}
        <br />
        {SP_CONFIG.address.line2}
      </>
    ),
  },
  {
    icon: Phone,
    titleEn: 'Phone',
    titleAr: 'الهاتف',
    content: (
      <a href={SP_CONFIG.phone.href} className="hover:text-brand">
        {SP_CONFIG.phone.display}
      </a>
    ),
  },
  {
    icon: Mail,
    titleEn: 'Email',
    titleAr: 'البريد الإلكتروني',
    content: (
      <>
        <a href={`mailto:${SP_CONFIG.email.general}`} className="hover:text-brand">
          {SP_CONFIG.email.general}
        </a>
        <br />
        <a href={`mailto:${SP_CONFIG.email.business}`} className="hover:text-brand">
          {SP_CONFIG.email.business}
        </a>
      </>
    ),
  },
  {
    icon: Briefcase,
    titleEn: 'Careers',
    titleAr: 'الوظائف',
    content: (
      <a href={`mailto:${SP_CONFIG.email.careers}`} className="hover:text-brand">
        {SP_CONFIG.email.careers}
      </a>
    ),
  },
]

export default function Contact() {
  useDocumentHead({
    title: 'Contact',
    description: 'Contact Sky Ports for business inquiries, operations, partnerships, careers, and general information.',
  })

  return (
    <>
      <Hero image="/assets/loader-truck.webp" compact>
        <Eyebrow en="Contact" ar="تواصل معنا" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="Start the conversation." ar="ابدأ التواصل." />
        </h1>
        <p className="mt-6 max-w-[700px] text-lg text-white/70">
          <T
            en="For business inquiries, operations, partnerships, careers, or general information, connect with Sky Ports."
            ar="للاستفسارات التجارية أو التشغيلية أو الشراكات أو الوظائف أو المعلومات العامة، تواصل مع سكاي بورتس."
          />
        </p>
      </Hero>

      <Section>
        <Container className="grid gap-[22px] lg:grid-cols-2">
          <Reveal>
            <SectionTitle eyebrowEn="Get in Touch" eyebrowAr="تواصل معنا" titleEn="We are ready to help." titleAr="نحن جاهزون للمساعدة." />
            <div className="mt-8 grid gap-[22px] sm:grid-cols-2">
              {INFO_CARDS.map((card) => (
                <Card key={card.titleEn}>
                  <IconBadge>
                    <card.icon size={20} strokeWidth={2} />
                  </IconBadge>
                  <h3 className="mb-2 text-xl font-bold text-navy">
                    <T en={card.titleEn} ar={card.titleAr} />
                  </h3>
                  <p className="text-[15px] text-muted">{card.content}</p>
                </Card>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-navy p-8 text-white">
              <IconBadge light>
                <Navigation size={20} strokeWidth={2} />
              </IconBadge>
              <h3 className="text-xl font-bold text-white">
                <T en="Location" ar="الموقع" />
              </h3>
              <p className="my-3 text-white/65">
                <T en="Open Sky Ports location on Google Maps." ar="افتح موقع سكاي بورتس على خرائط جوجل." />
              </p>
              <Btn href={SP_CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer" variant="light">
                <T en="Open Map" ar="افتح الخريطة" />
              </Btn>
            </div>
          </Reveal>

          <Reveal as={Card}>
            <h3 className="text-xl font-bold text-navy">
              <T en="Send an Inquiry" ar="أرسل استفساراً" />
            </h3>
            <p className="mb-6 mt-2.5 text-[15px] text-muted">
              <T en="Share a few details and our team will get back to you shortly." ar="شاركنا بعض التفاصيل وسيتواصل معك فريقنا في أقرب وقت." />
            </p>
            <ContactForm />
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
