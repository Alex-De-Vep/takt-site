import AndroidRounded from '@mui/icons-material/AndroidRounded'
import DownloadRounded from '@mui/icons-material/DownloadRounded'
import LaptopMacRounded from '@mui/icons-material/LaptopMacRounded'
import { links } from '../config/product-links'

const downloads = [
  {
    platform: 'macOS',
    Icon: LaptopMacRounded,
    requirements: 'macOS 26 и новее · Apple Silicon',
    file: 'DMG',
    url: links.macDownload,
    note: 'Версия 0.3.37. Подписана Apple Development. Из-за отсутствия нотариализации Gatekeeper может ограничить запуск.',
  },
  {
    platform: 'Android',
    Icon: AndroidRounded,
    requirements: 'Android 8.0 и новее',
    file: 'APK',
    url: links.androidDownload,
    note: 'Версия 0.1.3. Тестовая сборка для установки из файла.',
  },
]

export function DownloadSection() {
  return (
    <section className="shell content-section download-section" id="download" aria-labelledby="download-title">
      <div className="download-intro">
        <h2 id="download-title">Скачать Takt</h2>
        <p>Продолжайте с того же места на Mac и Android. Задачи и заметки синхронизируются через аккаунт Takt.</p>
      </div>
      <p className="build-status">Предварительные сборки</p>
      <div className="download-grid">
        {downloads.map(({ platform, Icon, requirements, file, url, note }) => (
          <article className="download-card" key={platform}>
            <div className="download-platform">
              <span><Icon /></span>
              <div>
                <h3>{platform}</h3>
                <p>{requirements}</p>
              </div>
            </div>
            <a className="button button-primary" href={url}>
              <DownloadRounded fontSize="small" /> Скачать {file}
            </a>
            <p className="build-note">{note}</p>
          </article>
        ))}
      </div>
      <a className="release-link" href={links.releases}>Все выпуски и контрольные суммы на GitHub</a>
    </section>
  )
}
