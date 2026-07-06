import { SP_CONFIG } from './config'

// Single integration point for contact-form submissions. Today this opens the
// visitor's email client with a pre-filled message (no backend available yet).
// To connect a real API/CRM later, replace the body of this function with a
// fetch()/SDK call — the ContactForm component only cares that it returns
// without throwing on success.
export function submitInquiry({ name, company, email, phone, inquiryType, message }) {
  const subject = `New website inquiry from ${name}`
  const bodyLines = [
    `Name: ${name}`,
    `Company: ${company || '-'}`,
    `Email: ${email}`,
    `Phone: ${phone || '-'}`,
    `Inquiry Type: ${inquiryType || '-'}`,
    '',
    'Message:',
    message,
  ]
  const mailtoUrl = `mailto:${SP_CONFIG.email.business}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`
  window.location.href = mailtoUrl
}
