import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded'
import assistantPreview from './screenshots/macos-assistant-en.png'

export function AssistantSection() {
  return (
    <section className="shell content-section" id="assistant" aria-labelledby="assistant-title">
      <div className="assistant-panel">
        <div className="assistant-copy">
          <p className="assistant-name"><AutoAwesomeRounded fontSize="small" /> ИИ-помощник</p>
          <h2 id="assistant-title">Помогает сделать первый шаг</h2>
          <blockquote>«Разбей подготовку коллекции на шаги»</blockquote>
          <p>Подключите ИИ-модель и опишите задачу. Takt предложит черновик с подзадачами, который можно проверить и отредактировать перед добавлением.</p>
        </div>
        <figure className="assistant-preview">
          <a href={assistantPreview} aria-label="Открыть скриншот ИИ-чата Takt">
            <img
              src={assistantPreview}
              width="2880"
              height="1680"
              alt="В ИИ-чате Takt показан черновик задачи с подзадачами и кнопкой добавления"
              loading="lazy"
              decoding="async"
            />
          </a>
        </figure>
      </div>
    </section>
  )
}
