import AndroidRounded from '@mui/icons-material/AndroidRounded'
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import CheckRounded from '@mui/icons-material/CheckRounded'
import DownloadRounded from '@mui/icons-material/DownloadRounded'
import GitHub from '@mui/icons-material/GitHub'
import LaptopMacRounded from '@mui/icons-material/LaptopMacRounded'
import MicNoneRounded from '@mui/icons-material/MicNoneRounded'
import NotesRounded from '@mui/icons-material/NotesRounded'
import TaskAltRounded from '@mui/icons-material/TaskAltRounded'
import androidAssistant from './assets/android-assistant-en.png'
import androidCalendar from './assets/android-calendar-en.png'
import androidTask from './assets/android-task-en.png'
import taktIcon from './assets/tasks-icon-preview.png'
import macWorkspace from './assets/workspace-light-ru.png'
import macWorkspaceEnglish from './assets/workspace-light-en.png'
import { links } from './links'

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Takt, в начало страницы">
      <img src={taktIcon} width="42" height="42" alt="" />
      <span>Takt</span>
    </a>
  )
}

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="main-nav" aria-label="По странице">
          <a href="#features">Возможности</a>
          <a href="#assistant">ИИ-помощник</a>
        </nav>
        <a className="button button-outline" href="#download">
          <DownloadRounded fontSize="small" />
          Скачать
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="platforms">
          <LaptopMacRounded fontSize="small" />
          <AndroidRounded fontSize="small" />
          macOS и Android
        </p>
        <h1 id="hero-title">
          Задачи, заметки и время <span>на главное.</span>
        </h1>
        <p className="hero-description">
          Соберите дела и идеи, выберите главное на сегодня и выделите для него время в календаре.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#download">
            <DownloadRounded fontSize="small" />
            Скачать Takt
          </a>
          <a className="text-link" href="#features">Как это работает</a>
        </div>
      </div>
      <figure className="hero-media">
        <a className="hero-image" href={macWorkspace} aria-label="Открыть снимок Takt для macOS в полном размере">
          <img
            src={macWorkspace}
            width="2880"
            height="1680"
            alt="Рабочее окно Takt с задачей, списком подзадач и календарём"
            fetchPriority="high"
          />
        </a>
        <figcaption>Takt для macOS</figcaption>
      </figure>
    </section>
  )
}

function Planning() {
  return (
    <section className="container section planning" id="features" aria-labelledby="planning-title">
      <h2 id="planning-title">От задачи к плану на день.</h2>
      <div className="planning-grid">
        <article className="planning-card tasks-card">
          <div className="planning-copy">
            <span className="feature-icon"><TaskAltRounded /></span>
            <h3>Выберите главное на сегодня</h3>
            <p>Разбейте задачу «Подготовить новую коллекцию» на шаги, добавьте в «Сегодня» и поставьте срок с напоминанием.</p>
          </div>
          <a className="planning-image" href={androidTask} aria-label="Открыть снимок задачи на Android в полном размере">
            <img src={androidTask} width="1080" height="2400" alt="Задача на Android с чек-листом и сроком" loading="lazy" />
          </a>
        </article>
        <article className="planning-card calendar-card">
          <div className="planning-copy">
            <span className="feature-icon"><CalendarMonthOutlined /></span>
            <h3>Выделите время на работу</h3>
            <p>У задачи уже есть срок. Теперь забронируйте в календаре два часа на работу над коллекцией.</p>
          </div>
          <a className="planning-image" href={androidCalendar} aria-label="Открыть снимок календаря на Android в полном размере">
            <img src={androidCalendar} width="1080" height="2400" alt="Расписание на Android с выделенным временем на работу над коллекцией" loading="lazy" />
          </a>
        </article>
      </div>
    </section>
  )
}

function Notes() {
  return (
    <section className="container section" aria-labelledby="notes-title">
      <div className="notes-panel">
        <div className="feature-copy">
          <span className="feature-icon"><NotesRounded /></span>
          <h2 id="notes-title">Держите идеи под рукой.</h2>
          <p>Соберите мысли, ссылки и изображения в одной заметке. Если удобнее говорить, запишите голос и добавьте расшифровку к тексту.</p>
        </div>
        <figure className="note-example">
          <figcaption>Пример заметки</figcaption>
          <h3>Идеи для новой коллекции</h3>
          <p>Начать с трёх основных образов. Сохранить сюда референсы для съёмки.</p>
          <ul className="note-list">
            <li><CheckRounded fontSize="small" /> Подобрать цветовую палитру</li>
            <li><CheckRounded fontSize="small" /> Собрать примеры ракурсов</li>
          </ul>
          <div className="note-recording"><MicNoneRounded fontSize="small" /> Голосовая запись · 0:48</div>
        </figure>
      </div>
    </section>
  )
}

function Assistant() {
  return (
    <section className="container section assistant" id="assistant" aria-labelledby="assistant-title">
      <div className="feature-copy">
        <span className="feature-icon assistant-icon"><AutoAwesomeRounded /></span>
        <h2 id="assistant-title">Попросите помощника начать.</h2>
        <blockquote className="prompt">«Разбей подготовку коллекции на шаги»</blockquote>
        <p>Подключите свою ИИ-модель. Помощник предложит задачу с подзадачами, которую можно проверить и отредактировать перед добавлением.</p>
      </div>
      <div className="assistant-media">
        <a href={androidAssistant} aria-label="Открыть снимок ИИ-чата в полном размере">
          <img src={androidAssistant} width="1080" height="2400" alt="ИИ-чат Takt с предложением задачи и кнопками подтверждения" loading="lazy" />
        </a>
      </div>
    </section>
  )
}

function Sync() {
  return (
    <section className="container section sync" aria-labelledby="sync-title">
      <div className="sync-copy">
        <h2 id="sync-title">Продолжите на другом устройстве.</h2>
        <p>Добавьте задачу на Mac и откройте её на Android. Войдите в один аккаунт Takt, чтобы синхронизировать задачи и заметки.</p>
      </div>
      <div className="sync-screens">
        <figure className="sync-mac">
          <img src={macWorkspaceEnglish} width="2880" height="1680" alt="Задача о новой коллекции в рабочем окне macOS" loading="lazy" />
          <figcaption>macOS</figcaption>
        </figure>
        <figure className="sync-android">
          <img src={androidTask} width="1080" height="2400" alt="Та же задача о новой коллекции в Takt на Android" loading="lazy" />
          <figcaption>Android</figcaption>
        </figure>
      </div>
    </section>
  )
}

function Downloads() {
  return (
    <section className="container section download" id="download" aria-labelledby="download-title">
      <div className="download-panel">
        <h2 id="download-title">Скачать Takt</h2>
        <p className="download-intro">Предварительные сборки для macOS и Android.</p>
        <div className="download-grid">
          <article className="download-card">
            <h3><LaptopMacRounded /> macOS</h3>
            <p>macOS 26 и новее · Apple Silicon</p>
            <a className="button button-primary" href={links.macDownload}>
              <DownloadRounded fontSize="small" /> Скачать DMG
            </a>
            <p className="build-note">Версия 0.3.37. Подписана Apple Development. Из-за отсутствия нотариализации Gatekeeper может ограничить запуск.</p>
          </article>
          <article className="download-card">
            <h3><AndroidRounded /> Android</h3>
            <p>Android 8.0 и новее</p>
            <a className="button button-primary" href={links.androidDownload}>
              <DownloadRounded fontSize="small" /> Скачать APK
            </a>
            <p className="build-note">Версия 0.1.3. Тестовая сборка для установки из файла.</p>
          </article>
        </div>
        <a className="release-link" href={links.releases}>Все выпуски и контрольные суммы на GitHub</a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand />
        <nav aria-label="О проекте">
          <a href={links.repository}><GitHub fontSize="small" /> Исходный код</a>
          <a href={links.help}>Справка</a>
          <a href={links.privacy}>Конфиденциальность</a>
        </nav>
      </div>
    </footer>
  )
}

export function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Перейти к содержанию</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Planning />
        <Notes />
        <Assistant />
        <Sync />
        <Downloads />
      </main>
      <Footer />
    </div>
  )
}
