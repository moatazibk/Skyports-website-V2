// The external recruitment platform — linked only from the Careers page's
// own "Apply Now" button, not from primary navigation, so visitors can read
// about the company before leaving the site.
export const CAREERS_URL = 'https://sky-careers2.vercel.app/'

// Items with `to` are internal routes; items with `href` are external links
// (opened in a new tab). Shared by the header and footer so nav structure
// only lives in one place.
export const NAV_LINKS = [
  { to: '/', en: 'Home', ar: 'الرئيسية' },
  { to: '/about', en: 'About', ar: 'عن الشركة' },
  { to: '/services', en: 'Services', ar: 'الخدمات' },
  { to: '/technology', en: 'Technology', ar: 'التكنولوجيا' },
  { to: '/operations', en: 'Operations', ar: 'العمليات' },
  { to: '/careers', en: 'Careers', ar: 'الوظائف' },
  { to: '/contact', en: 'Contact', ar: 'تواصل معنا' },
]
