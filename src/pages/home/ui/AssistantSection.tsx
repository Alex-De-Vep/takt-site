import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import { useState } from 'react'
import taskPreview from './screenshots/chat-task.webp'
import notePreview from './screenshots/chat-note.webp'
import eventPreview from './screenshots/chat-event.webp'
import rewritePreview from './screenshots/chat-rewrite.webp'

const chatPreviews = [
  {
    src: taskPreview,
    alt: 'Чат Takt предлагает создать задачу «Подготовить кейс для портфолио» с тремя подзадачами.',
  },
  {
    src: notePreview,
    alt: 'Чат Takt подводит итоги по задачам и заметкам из папки «Проекты» и предлагает сохранить их как заметку.',
  },
  {
    src: eventPreview,
    alt: 'Чат Takt предлагает добавить в календарь получасовую встречу «Обсуждение портфолио» с напоминанием.',
  },
  {
    src: rewritePreview,
    alt: 'Чат Takt показывает сокращённое описание кейса и предлагает заменить текст заметки или добавить правку в конец.',
  },
]

export function AssistantSection() {
  const [{ current, outgoing }, setSelection] = useState({ current: 0, outgoing: -1 })

  function nextPreview() {
    setSelection(({ current }) => ({
      current: (current + 1) % chatPreviews.length,
      outgoing: current,
    }))
  }

  return (
    <section className="shell content-section" id="assistant" aria-labelledby="assistant-title">
      <div className="assistant-panel">
        <div className="assistant-copy">
          <p className="assistant-name"><AutoAwesomeRounded fontSize="small" /> ИИ-помощник</p>
          <h2 id="assistant-title">Твой ИИ-ассистент. Веди задачи и держи весь проект в фокусе.</h2>
          <p className="assistant-intro">
            Подключи к Takt ИИ-сервис, которым уже пользуешься. Обсуждай с ассистентом отдельную задачу или заметку, чтобы быстрее понять, что делать дальше.
          </p>
        </div>
        <div className="assistant-gallery" role="group" aria-label="Примеры работы ассистента">
          <figure id="assistant-preview" className="assistant-preview">
            {chatPreviews.map(({ src, alt }, index) => {
              const depth = (index - current + chatPreviews.length) % chatPreviews.length
              return (
                <div
                  key={src}
                  className="assistant-preview-card"
                  data-depth={depth}
                  data-exiting={index === outgoing}
                  aria-hidden={depth !== 0}
                >
                  <img src={src} width="940" height="1136" alt={alt} loading="lazy" decoding="async" />
                </div>
              )
            })}
          </figure>
          <button
            type="button"
            className="assistant-gallery-arrow"
            aria-controls="assistant-preview"
            aria-label="Следующий скриншот"
            onClick={nextPreview}
          >
            <ChevronRightRounded />
          </button>
        </div>
      </div>
    </section>
  )
}
