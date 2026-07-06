// Central place for all Sky Ports site/contact details.
// TODO(business): the values below are professional placeholders pending final
// confirmation from Sky Ports — replace phone, email, address, maps link, social
// links, and siteUrl here once approved. Nothing else in the app should hardcode
// these values; import SP_CONFIG instead so a future change only happens once.
export const SP_CONFIG = {
  siteUrl: 'https://www.sky-ports.com',
  phone: {
    display: '+20 2 1234 5678',
    href: 'tel:+20212345678',
  },
  email: {
    general: 'info@sky-ports.com',
    business: 'hello@sky-ports.com',
    careers: 'hr@sky-ports.com',
  },
  address: {
    line1: 'City Mark Mall, El Sheikh Zayed',
    line2: 'Giza, Egypt',
  },
  mapsUrl: 'https://maps.app.goo.gl/6eXjCegiaCE55drSA',
  social: {
    linkedin: 'https://www.linkedin.com/company/sky-ports/',
    facebook: 'https://www.facebook.com/profile.php?id=61551178858281',
    instagram: 'https://www.instagram.com/skyports_official/',
  },
}
