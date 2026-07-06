import { useEffect } from 'react'
import { SP_CONFIG } from './config'

function setMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href, extraAttrs = {}) {
  const selector = extraAttrs.hreflang ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]` : `link[rel="${rel}"]`
  let el = document.querySelector(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    Object.entries(extraAttrs).forEach(([key, value]) => el.setAttribute(key, value))
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Sets the page title, canonical URL, and Open Graph/Twitter meta tags for the active route. */
export function useDocumentHead({ title, description, image = '/assets/home-hero.webp' }) {
  useEffect(() => {
    const fullTitle = `${title} | Sky Ports`
    const canonicalUrl = `${SP_CONFIG.siteUrl}${window.location.pathname}`
    const absoluteImage = image.startsWith('http') ? image : `${SP_CONFIG.siteUrl}${image}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:image', absoluteImage)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'Sky Ports')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', absoluteImage)

    setLink('canonical', canonicalUrl)
    // Same URL serves both languages (client-side toggle) — self-referencing
    // hreflang is a minimal compromise; true bilingual indexing would need
    // separate /ar/... routes.
    setLink('alternate', canonicalUrl, { hreflang: 'en' })
    setLink('alternate', canonicalUrl, { hreflang: 'ar' })
    setLink('alternate', canonicalUrl, { hreflang: 'x-default' })
  }, [title, description, image])
}
