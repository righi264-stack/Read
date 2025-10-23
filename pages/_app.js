import '../styles/globals.css'
import { useState, useEffect } from 'react'

export default function App({ Component, pageProps }) {
  const [lang, setLang] = useState('ar') // default Arabic
  useEffect(() => {
    const stored = typeof window !== 'undefined' && localStorage.getItem('site-lang')
    if (stored) setLang(stored)
  }, [])
  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('site-lang', lang)
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en'
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  return <Component {...pageProps} siteLang={lang} setSiteLang={setLang} />
}
