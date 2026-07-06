import { useDocumentHead } from '../lib/useDocumentHead'
import { T } from '../context/LanguageContext'
import { Btn, Container, Eyebrow, Hero } from '../components/ui'

export default function NotFound() {
  useDocumentHead({
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found on the Sky Ports website.',
  })

  return (
    <Hero>
      <Container>
        <Eyebrow en="404" ar="404" />
        <h1 className="text-[clamp(35px,5vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <T en="Page not found." ar="الصفحة غير موجودة." />
        </h1>
        <p className="mt-6 max-w-[600px] text-lg text-white/70">
          <T
            en="The page you are looking for may have been moved or no longer exists."
            ar="الصفحة التي تبحث عنها ربما تم نقلها أو لم تعد موجودة."
          />
        </p>
        <Btn to="/" variant="primary" className="mt-8">
          <T en="Back to Home" ar="العودة إلى الرئيسية" />
        </Btn>
      </Container>
    </Hero>
  )
}
