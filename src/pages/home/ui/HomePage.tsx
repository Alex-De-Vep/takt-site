import DownloadRounded from '@mui/icons-material/DownloadRounded'
import GitHub from '@mui/icons-material/GitHub'
import { Brand } from '@/shared/ui/brand'
import { links } from '../config/product-links'
import { AssistantSection } from './AssistantSection'
import { DownloadSection } from './DownloadSection'
import { HeroSection } from './HeroSection'
import { ScenariosSection } from './ScenariosSection'
import './home-page.css'

export function HomePage() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Brand />
          <nav className="header-nav" aria-label="По странице">
            <a href="#features">Сценарии</a>
            <a href="#assistant">ИИ-помощник</a>
          </nav>
          <a className="button button-outline" href="#download">
            <DownloadRounded fontSize="small" /> Скачать
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <HeroSection />
        <ScenariosSection />
        <AssistantSection />
        <DownloadSection />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <Brand />
          <nav aria-label="О проекте">
            <a href={links.repository}><GitHub fontSize="small" /> Исходный код</a>
            <a href={links.help}>Справка</a>
            <a href={links.privacy}>Конфиденциальность</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
