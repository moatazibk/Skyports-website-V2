import { forwardRef } from 'react'
import { Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { T } from '../context/LanguageContext'
import Counter from './Counter'

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-[min(1180px,calc(100%-2rem))] sm:w-[min(1180px,calc(100%-3rem))] ${className}`}>{children}</div>
}

export function Section({ tight = false, className = '', children }) {
  return <section className={`${tight ? 'py-10 sm:py-12 lg:py-16' : 'py-14 sm:py-20 lg:py-24'} ${className}`}>{children}</section>
}

/** Page header. A flat scrim over the photo keeps text legible without a decorative gradient. */
export function Hero({ image, compact = false, className = '', children }) {
  return (
    <section
      className={`relative overflow-hidden bg-navy-2 text-white ${
        compact ? 'pb-10 pt-[100px] sm:pb-14 sm:pt-[130px] md:pb-16 md:pt-[150px]' : 'pb-12 pt-[110px] sm:pb-16 sm:pt-[140px] md:pb-20 md:pt-[170px]'
      } ${className}`}
    >
      {image && (
        <>
          <img src={image} alt="" loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-navy-2/72" />
        </>
      )}
      <Container className="relative">{children}</Container>
    </section>
  )
}

/** A real photograph in a rounded frame — used tastefully alongside icon-driven content. Lazy-loaded since it's never the hero/LCP element. */
export const Photo = forwardRef(function Photo({ src, alt, className = '' }, ref) {
  return (
    <div ref={ref} className={`overflow-hidden rounded-2xl ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  )
})

export function Eyebrow({ en, ar, className = '' }) {
  return (
    <div className={`mb-3.5 inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-brand rtl:tracking-normal ${className}`}>
      <span className="h-0.5 w-9 bg-brand rtl:order-2" />
      <T en={en} ar={ar} />
    </div>
  )
}

export function SectionTitle({ eyebrowEn, eyebrowAr, titleEn, titleAr, descEn, descAr, light = false, className = '' }) {
  return (
    <div className={`max-w-[850px] ${className}`}>
      <Eyebrow en={eyebrowEn} ar={eyebrowAr} />
      <h2 className={`text-[clamp(29px,3.8vw,52px)] font-extrabold leading-[1.08] tracking-[-0.03em] ${light ? 'text-white' : 'text-ink'}`}>
        <T en={titleEn} ar={titleAr} />
      </h2>
      {(descEn || descAr) && (
        <p className={`mt-5 max-w-[760px] text-lg ${light ? 'text-white/70' : 'text-muted'}`}>
          <T en={descEn} ar={descAr} />
        </p>
      )}
    </div>
  )
}

const BTN_VARIANTS = {
  primary: 'bg-brand text-white hover:bg-brand-dark',
  secondary: 'border border-white/25 bg-white/10 text-white hover:bg-white/15',
  light: 'bg-white text-navy hover:bg-white/90',
  outline: 'border border-navy/20 text-navy hover:border-brand hover:text-brand',
}

export function Btn({ to, href, variant = 'primary', className = '', children, ...props }) {
  const classes = `inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 font-bold transition-colors duration-200 active:scale-[0.97] ${BTN_VARIANTS[variant]} ${className}`
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export const Card = forwardRef(function Card({ className = '', children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={`min-h-0 rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-lg hover:shadow-navy-2/5 sm:min-h-[210px] sm:p-7 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
})

export function IconBadge({ children, light = false, className = '' }) {
  return (
    <div
      className={`mb-5 grid h-11 w-11 place-items-center rounded-xl ${
        light ? 'bg-white/12 text-white' : 'bg-brand/10 text-brand'
      } ${className}`}
    >
      {children}
    </div>
  )
}

/** Elevates a plain paragraph into a premium statement card with a brand accent. */
export function StatementCard({ textEn, textAr, className = '' }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-white p-8 ${className}`}>
      <span className="absolute inset-y-0 start-0 w-1 bg-brand" />
      <Quote size={28} strokeWidth={1.5} className="mb-4 text-brand/40" />
      <p className="text-lg font-medium leading-relaxed text-navy">
        <T en={textEn} ar={textAr} />
      </p>
    </div>
  )
}

export function Cta({ titleEn, titleAr, descEn, descAr, action }) {
  return (
    <div className="grid items-center gap-8 rounded-2xl bg-navy p-8 text-white sm:p-10 md:grid-cols-[1fr_auto] md:p-[52px]">
      <div>
        <h2 className="text-[clamp(27px,3.3vw,42px)] font-extrabold tracking-[-0.03em] text-white">
          <T en={titleEn} ar={titleAr} />
        </h2>
        <p className="mt-3 max-w-[600px] text-white/70">
          <T en={descEn} ar={descAr} />
        </p>
      </div>
      <div>{action}</div>
    </div>
  )
}

/** Flat, solid-color section wrapper used for visual rhythm between white sections. */
export function Band({ className = '', children }) {
  return <div className={`bg-navy text-white ${className}`}>{children}</div>
}

export function Badge({ children, light = false, className = '' }) {
  return (
    <span
      className={`mb-3.5 inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-extrabold ${
        light ? 'border-white/20 bg-white/10 text-white' : 'border-navy/12 bg-navy/[0.04] text-navy'
      } ${className}`}
    >
      {children}
    </span>
  )
}

export const StatTile = forwardRef(function StatTile({ end, suffix = '', labelEn, labelAr, className = '' }, ref) {
  return (
    <div ref={ref} className={`rounded-2xl border border-white/14 bg-white/[0.06] p-3.5 sm:p-5 ${className}`}>
      <Counter end={end} suffix={suffix} className="block text-[clamp(22px,3.6vw,46px)] font-extrabold leading-none tracking-[-0.03em] text-white" />
      <span className="text-[11px] font-semibold text-white/65 sm:text-[13px]">
        <T en={labelEn} ar={labelAr} />
      </span>
    </div>
  )
})

export const Kpi = forwardRef(function Kpi({ end, suffix = '', labelEn, labelAr, className = '' }, ref) {
  return (
    <div ref={ref} className={`rounded-2xl border border-line bg-white p-4 sm:p-6 ${className}`}>
      <Counter end={end} suffix={suffix} className="block text-[clamp(22px,3.6vw,44px)] font-extrabold leading-none tracking-[-0.03em] text-brand" />
      <span className="mt-2.5 block text-sm font-bold text-navy">
        <T en={labelEn} ar={labelAr} />
      </span>
    </div>
  )
})
