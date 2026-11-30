import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded'
import assistantPreview from './screenshots/macos-assistant-ru.png'

export function AssistantSection() {
  return (
    <section className="shell content-section" id="assistant" aria-labelledby="assistant-title">
      <div className="assistant-panel">
        <div className="assistant-copy">
          <p className="assistant-name"><AutoAwesomeRounded fontSize="small" /> ИИ-помощник</p>
          <h2 id="assistant-title">Продолжай с того, что уже записал</h2>
          <blockquote>«Собери повестку встречи из этой заметки»</blockquote>
          <p>Открой задачу или заметку и напиши, с чем нужна помощь. Takt предложит подзадачи или подготовит правки к тексту. Ты сможешь проверить результат и решить, что сохранить.</p>
        </div>
        <figure className="assistant-preview">
          <a href={assistantPreview} aria-label="Открыть скриншот помощника Takt в полном размере">
            <img
              src={assistantPreview}
              width="2880"
              height="1680"
              alt="В Takt для macOS открыта заметка «Подготовка к встрече». Помощник предлагает повестку с кнопкой «Добавить в конец»."
              loading="lazy"
              decoding="async"
            />
          </a>
        </figure>
      </div>
    </section>
  )
}
