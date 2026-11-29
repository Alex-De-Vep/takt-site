import DownloadRounded from '@mui/icons-material/DownloadRounded'
import desktopWorkspace from './screenshots/workspace-light-ru.png'
import mobileTask from './screenshots/android-task-en.png'

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-copy">
        <h1 id="hero-title">Личный помощник<br /> <span>для работы и жизни</span></h1>
        <p>Takt помогает собрать дела и идеи, решить, с чего начать, и выделить время на важное.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#download">
            <DownloadRounded fontSize="small" /> Скачать Takt
          </a>
          <a className="button button-outline" href="#features">Посмотреть примеры</a>
        </div>
        <p className="hero-platforms">Для macOS и Android</p>
      </div>
      <div className="shell">
        <figure className="workspace-preview">
          <a className="workspace-desktop" href={desktopWorkspace} aria-label="Открыть скриншот Takt для macOS">
            <img src={desktopWorkspace} width="2880" height="1680" alt="В Takt для macOS видны задача о новой коллекции, подзадачи и расписание" fetchPriority="high" />
          </a>
          <a className="workspace-mobile" href={mobileTask} aria-label="Открыть скриншот Takt для Android">
            <img src={mobileTask} width="1080" height="2400" alt="Та же задача в Takt для Android со сроком и списком шагов" />
          </a>
        </figure>
      </div>
    </section>
  )
}
