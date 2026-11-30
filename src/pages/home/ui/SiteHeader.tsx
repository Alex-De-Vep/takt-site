import ChatBubbleOutlineRounded from '@mui/icons-material/ChatBubbleOutlineRounded'
import PersonOutlineRounded from '@mui/icons-material/PersonOutlineRounded'
import { useEffect, useState } from 'react'
import { Brand } from '@/shared/ui/brand'
import { links } from '../config/product-links'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let wasScrolled = false
    const syncScroll = () => {
      const isScrolled = window.scrollY > 0
      if (isScrolled !== wasScrolled) {
        wasScrolled = isScrolled
        setScrolled(isScrolled)
      }
    }

    window.addEventListener('scroll', syncScroll, { passive: true })
    syncScroll()
    return () => window.removeEventListener('scroll', syncScroll)
  }, [])

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <nav className="header-nav" aria-label="По странице">
          <a href="#features">Сценарии</a>
          <a href="#assistant">ИИ-помощник</a>
          <a href="#download">Скачать</a>
        </nav>

        <Brand />

        <div className="header-actions">
          <a className="header-contact" href={links.contact} aria-label="Контакты">
            <PersonOutlineRounded fontSize="small" />
            <span>Контакты</span>
          </a>
          <a className="button button-outline header-feedback" href={links.feedback} aria-label="Обратная связь">
            <ChatBubbleOutlineRounded fontSize="small" />
            <span>Обратная связь</span>
          </a>
        </div>
      </div>
    </header>
  )
}
