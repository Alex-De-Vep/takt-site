import AddRounded from '@mui/icons-material/AddRounded'
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded'
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded'
import AttachFileRounded from '@mui/icons-material/AttachFileRounded'
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined'
import BatteryFullRounded from '@mui/icons-material/BatteryFullRounded'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import CheckBoxOutlineBlankRounded from '@mui/icons-material/CheckBoxOutlineBlankRounded'
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded'
import EditOutlined from '@mui/icons-material/EditOutlined'
import ExpandMoreRounded from '@mui/icons-material/ExpandMoreRounded'
import FolderOutlined from '@mui/icons-material/FolderOutlined'
import HistoryRounded from '@mui/icons-material/HistoryRounded'
import LinkRounded from '@mui/icons-material/LinkRounded'
import ListAltRounded from '@mui/icons-material/ListAltRounded'
import MicNoneRounded from '@mui/icons-material/MicNoneRounded'
import MoreVertRounded from '@mui/icons-material/MoreVertRounded'
import NotesRounded from '@mui/icons-material/NotesRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import RadioButtonUncheckedRounded from '@mui/icons-material/RadioButtonUncheckedRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import SendRounded from '@mui/icons-material/SendRounded'
import SettingsOutlined from '@mui/icons-material/SettingsOutlined'
import StarBorderRounded from '@mui/icons-material/StarBorderRounded'
import TaskAltRounded from '@mui/icons-material/TaskAltRounded'
import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import anthropicMark from './demo/model-logos/anthropic.svg'
import chatgptMark from './demo/model-logos/chatgpt.svg'
import deepseekMark from './demo/model-logos/deepseek.svg'
import googleMark from './demo/model-logos/google.svg'
import './scenario-preview.css'

const noteTitle = 'Поездка на выходные'
const taskTitle = 'Подготовить поездку'
const taskDescription = 'Собрать всё для поездки на два дня.'
const steps = ['Выбрать маршрут', 'Купить билеты', 'Забронировать жильё']
// Android's AssistantGradientColors are shared by the composer, reply and chat icons.
const assistantColors = [
  '#3672f7', '#2f67fc', '#445cfb', '#7551f7', '#9b47ed', '#be3edf', '#df35cc',
  '#e730a6', '#ef2c82', '#f6295f', '#fb2834', '#fd2715', '#fd2501',
]
const assistantGradient = 'linear-gradient(to bottom right, ' + assistantColors.join(', ') + ')'
const phases = {
  saveNote: 5300, notes: 5720, insertNote: 6300, selectChat: 7770, chat: 8240,
  sent: 11750, reply: 12350, proposal: 13370, applyTask: 15050, taskApplied: 15410, openTask: 16150, task: 16600,
  backFromTask: 18650, returnToChat: 19080, selectCalendar: 19900, calendar: 20370,
  selectTasks: 23250, tasks: 23720,
  selectNotes: 27450, returnToNotes: 27920, newNote: 28750, end: 29200,
}
const checkLead = 180
const checkHold = 450
const caretHold = 400
const captions = {
  note: 'Заметка · Поездка на выходные',
  notes: 'Заметки · Личные дела',
  chat: 'Помощник · План поездки',
  task: 'Задача · Три шага до поездки',
  events: 'Событие · Выезд в субботу в 08:30',
  tasks: 'Задачи · Дела перед поездкой',
} as const

const pageChanges = [
  [phases.returnToNotes, 'notes'],
  [phases.tasks, 'tasks'],
  [phases.calendar, 'events'],
  [phases.returnToChat, 'chat'],
  [phases.task, 'task'],
  [phases.chat, 'chat'],
  [phases.notes, 'notes'],
] as const

const previewTasks: ReadonlyArray<{ title: string; description?: string; details?: string; completeAt?: number }> = [
  { title: taskTitle, description: taskDescription, details: 'Подзадачи 0/' + steps.length },
  { title: 'Скачать карту города', completeAt: 24900 },
  { title: 'Проверить прогноз погоды', completeAt: 26050 },
]

const existingNotes = [
  { title: 'Планы на декабрь', preview: 'Встречи, подарки и идеи на каникулы.', date: '28 нояб.' },
  { title: 'Места для прогулок', preview: 'Парк у реки и маршрут через старый город.', date: '24 нояб.' },
] as const

const navigation = [
  { icon: ListAltRounded, name: 'tasks' },
  { icon: NotesRounded, name: 'notes' },
  { icon: CalendarMonthOutlined, name: 'events' },
  { icon: AutoAwesomeOutlined, name: 'chat' },
  { icon: SettingsOutlined, name: 'settings' },
] as const
type NavigationTab = typeof navigation[number]['name']

const workspaceTabs = { note: 'notes', notes: 'notes', chat: 'chat', task: 'chat', events: 'events', tasks: 'tasks' } as const
const tabChanges = [
  [phases.selectChat, phases.chat, 'chat'],
  [phases.selectCalendar, phases.calendar, 'events'],
  [phases.selectTasks, phases.tasks, 'tasks'],
  [phases.selectNotes, phases.returnToNotes, 'notes'],
] as const

const orbitSymbols = [
  { name: 'OpenAI', mark: chatgptMark, angle: 202 },
  { name: 'Claude', mark: anthropicMark, angle: 333, color: 'peach' },
  { name: 'Gemini', mark: googleMark, angle: 21, color: 'mint' },
  { name: 'DeepSeek', mark: deepseekMark, angle: 153, color: 'blue' },
  { name: 'Заметки', Icon: NotesRounded, angle: 293, color: 'mint' },
  { name: 'Задачи', Icon: TaskAltRounded, angle: 56, color: 'violet' },
  { name: 'Календарь', Icon: CalendarMonthOutlined, angle: 119, color: 'blue' },
] as const

function typingCue(text: string, start: number) {
  const pace = [58, 49, 71, 43, 67, 57]
  let time = start
  const at = Array.from(text, (letter, index) => {
    time += letter === '.' ? 142 : pace[index % pace.length]
    return time
  })
  return { text, start, at, end: time }
}

const titleCue = typingCue(noteTitle, 280)
const noteCue = typingCue('Съездить на два дня. Лучше выехать в субботу утром.', 1690)
const promptCue = typingCue('Разбей подготовку к поездке на три шага.', 8730)
const replyWords = 'Вот план, который поможет подготовиться к поездке.'.split(' ').map((word, index) => ({
  text: index === 0 ? word : ' ' + word,
  at: phases.reply + 140 + index * 100,
}))
const cues = [
  ...Object.values(phases),
  ...[titleCue, noteCue, promptCue].flatMap(({ start, at, end }) => [start, ...at, end + caretHold]),
  ...replyWords.map(({ at }) => at),
  ...previewTasks.flatMap(({ completeAt }) =>
    completeAt === undefined ? [] : [completeAt - checkLead, completeAt, completeAt + checkHold]
  ),
].sort((left, right) => left - right)

function TypedText({ cue, time, placeholder }: {
  cue: ReturnType<typeof typingCue>
  time: number
  placeholder: string
}) {
  const nextCharacter = cue.at.findIndex((at) => at > time)
  const text = nextCharacter === -1 ? cue.text : cue.text.slice(0, nextCharacter)

  if (time < cue.start) return <span className="android-placeholder">{placeholder}</span>

  return <>{text}{time < cue.end + caretHold && <span className="android-caret" />}</>
}

function AndroidNavigation({ active, target, visible }: {
  active: NavigationTab
  target?: NavigationTab
  visible: boolean
}) {
  const selected = target ?? active
  const index = navigation.findIndex(({ name }) => name === selected)

  return (
    <div
      className="android-navigation"
      data-visible={visible}
      data-tab={selected}
      data-switching={target !== undefined}
      style={{ '--nav-index': index } as CSSProperties}
    >
      <span className="android-navigation-indicator" />
      {navigation.map(({ name, icon: Icon }) => (
        <span className="android-navigation-item" key={name} data-selected={selected === name}>
          <Icon />
        </span>
      ))}
    </div>
  )
}

function AndroidTaskList({ time, current }: { time: number; current: boolean }) {
  const completedCount = previewTasks.filter(({ completeAt }) => completeAt !== undefined && time >= completeAt + checkHold).length

  return (
    <div className="android-screen android-workspace android-tasks" data-current={current}>
      <div className="android-title">Задачи <span className="android-title-actions"><SearchRounded /><FolderOutlined /></span></div>
      <div className="android-calendar-tabs android-task-tabs"><span>Сегодня</span><strong>Входящие</strong><span>На неделе</span><span>Месяц</span><span>Все задачи</span></div>
      <div className="android-content android-task-list">
        <div className="android-task-group">
          {previewTasks.map(({ title, description, details, completeAt }) => {
            const completed = completeAt !== undefined && time >= completeAt
            const removed = completeAt !== undefined && time >= completeAt + checkHold
            const pressed = completeAt !== undefined && time >= completeAt - checkLead && !removed

            return (
              <div key={title} className="android-task-row-wrap" data-removed={removed}>
                <div className="android-list-slot">
                  <div className="android-task-row" data-completed={completed}>
                    <span className="android-task-toggle android-pressable" data-pressed={pressed}>
                      <RadioButtonUncheckedRounded /><CheckCircleRounded />
                    </span>
                    <div>
                      <strong>{title}</strong>
                      {description && <p>{description}</p>}
                      {details && <small>{details}</small>}
                    </div>
                    <StarBorderRounded />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div className="android-completed-group" data-visible={completedCount > 0}>
          <div className="android-list-slot">
            <div className="android-completed-label">Выполненные ({completedCount}) <ExpandMoreRounded /></div>
          </div>
        </div>
      </div>
      <div className="android-task-fab"><AddRounded /></div>
    </div>
  )
}

export function ScenariosSection() {
  const assistantId = useId()
  const navigationGradientId = assistantId + '-navigation'
  const actionGradientId = assistantId + '-action'
  const previewRef = useRef<HTMLElement>(null)
  const pausedAt = useRef(0)
  const autoplay = useRef(true)
  const [elapsed, setElapsed] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const preview = previewRef.current
    if (!preview || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.24) return
      observer.disconnect()
      if (autoplay.current) setPlaying(true)
    }, { threshold: 0.24 })

    observer.observe(preview)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return

    const start = performance.now() - pausedAt.current
    let timer: number

    function showNextCue() {
      const time = (performance.now() - start) % phases.end
      setElapsed(time)
      const next = cues.find((cue) => cue > time) ?? phases.end
      timer = window.setTimeout(showNextCue, Math.ceil(next - time))
    }

    showNextCue()

    return () => {
      window.clearTimeout(timer)
      pausedAt.current = (performance.now() - start) % phases.end
    }
  }, [playing])

  const stage = pageChanges.find(([time]) => elapsed >= time)?.[1] ?? 'note'
  const targetTab = tabChanges.find(([start, end]) => elapsed >= start && elapsed < end)?.[2]
  const sent = elapsed >= phases.sent
  const answered = elapsed >= phases.reply
  const applied = elapsed >= phases.taskApplied
  const showProposal = elapsed >= phases.proposal && !applied
  const label = playing ? 'Приостановить показ Android' : 'Воспроизвести показ Android'

  function togglePlayback() {
    autoplay.current = false
    setPlaying((current) => !current)
  }

  return (
    <section className="shell content-section scenarios" id="features" aria-labelledby="scenarios-title">
      <div className="scenarios-heading">
        <h2 id="scenarios-title">Как идея становится планом</h2>
        <p>Запиши идею, разложи её на шаги и выдели время в календаре.</p>
      </div>
      <figure className="orbit-preview" ref={previewRef}>
        <div
          className="orbit-stage"
          aria-hidden="true"
          data-playing={playing}
          style={{ '--orbit-duration': phases.end + 'ms' } as CSSProperties}
        >
          {orbitSymbols.map(({ name, angle, ...symbol }) => (
            <div
              key={name}
              className="orbit-symbol"
              data-color={'color' in symbol ? symbol.color : undefined}
              style={{ '--orbit-start': angle + 'deg' } as CSSProperties}
            >
              {'mark' in symbol ? <img src={symbol.mark} alt="" /> : <symbol.Icon />}
            </div>
          ))}
          <div
            className="android-preview"
            id="android-preview"
            style={{
              '--android-chat-gradient': assistantGradient,
              '--android-chat-action-fill': 'url(#' + actionGradientId + ')',
              '--android-chat-nav-fill': 'url(#' + navigationGradientId + ')',
            } as CSSProperties}
          >
            <svg className="android-gradient-definitions" width="0" height="0" focusable="false">
              <defs>
                <linearGradient id={navigationGradientId} x2="100%" y2="0%">
                  {assistantColors.map((color, index) => (
                    <stop key={color} offset={index / (assistantColors.length - 1)} stopColor={color} />
                  ))}
                </linearGradient>
                <linearGradient id={actionGradientId} href={'#' + navigationGradientId} x2="100%" y2="100%" />
              </defs>
            </svg>
            <div className="android-status"><span>9:41</span><BatteryFullRounded /></div>

            <div className="android-screen android-note" data-current={stage === 'note'}>
              <div className="android-title android-editor-title"><ArrowBackRounded /> Новая заметка</div>
              <div className="android-content android-editor">
                <p className="android-folder"><FolderOutlined /> Личные дела</p>
                <p className="android-editor-field android-editor-heading"><TypedText cue={titleCue} time={elapsed} placeholder="Название" /></p>
                <div className="android-editor-actions"><MicNoneRounded /></div>
                <div className="android-note-format"><b>Б</b><i>К</i><NotesRounded /><CheckBoxOutlineBlankRounded /><LinkRounded /><span>З</span></div>
                <p className="android-editor-field"><TypedText cue={noteCue} time={elapsed} placeholder="Текст заметки" /></p>
              </div>
              <div className="android-bottom-action android-pressable" data-pressed={elapsed >= phases.saveNote && elapsed < phases.notes}>
                Сохранить
              </div>
            </div>

            <div className="android-screen android-workspace android-notes" data-current={stage === 'notes'}>
              <div className="android-title">Заметки <span className="android-title-actions"><SearchRounded /><MoreVertRounded /></span></div>
              <div className="android-calendar-tabs android-notes-tabs"><strong>Все заметки</strong><span>Личные дела</span></div>
              <div className="android-content android-note-list">
                <div className="android-note-insertion" data-inserted={elapsed >= phases.insertNote}>
                  <div className="android-list-slot">
                    <div className="android-note-row">
                      <strong>{noteTitle}</strong>
                      <p>{noteCue.text}</p>
                      <small>Личные дела · 30 нояб.</small>
                    </div>
                  </div>
                </div>
                {existingNotes.map(({ title, preview, date }) => (
                  <div key={title} className="android-note-row">
                    <strong>{title}</strong><p>{preview}</p><small>Личные дела · {date}</small>
                  </div>
                ))}
              </div>
              <div className="android-event-action android-new-note android-pressable" data-pressed={elapsed >= phases.newNote}>
                <AddRounded /> Новая заметка
              </div>
            </div>

            <div className="android-screen android-workspace android-chat" data-current={stage === 'chat'}>
              <div className="android-title">Чат <span className="android-model">GPT‑6.2‑Sol <ExpandMoreRounded /></span></div>
              <div className="android-history"><span><HistoryRounded /> История</span><EditOutlined /></div>
              <div className="android-content android-messages" data-sent={sent}>
                <div className="android-chat-start">
                  <AutoAwesomeOutlined />
                  <strong>Начните разговор</strong>
                  <p>Обсудите планы, создайте задачи или прикрепите заметку, чтобы поработать над её текстом.</p>
                </div>
                {sent && (
                  <>
                    <p className="android-message android-message-user">{promptCue.text}</p>
                    {answered && (
                      <>
                        <div className="android-message android-message-reply">
                          <p className="android-reply-text">
                            {replyWords.map(({ text, at }) => <span key={at} data-visible={elapsed >= at}>{text}</span>)}
                          </p>
                          {applied && (
                            <div className="android-proposal-actions">
                              <span className="android-pressable" data-pressed={elapsed >= phases.openTask && elapsed < phases.task}>
                                Открыть задачу
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="android-proposal-slot" data-visible={showProposal}>
                          <div className="android-list-slot">
                            <div className="android-proposal">
                              <p className="android-proposal-label"><TaskAltRounded /> Новая задача</p>
                              <strong>{taskTitle}</strong>
                              <ul>{steps.map((step) => <li key={step}>{step}</li>)}</ul>
                              <div className="android-proposal-actions">
                                <span className="android-pressable" data-pressed={elapsed >= phases.applyTask && !applied}>Применить</span><span>Отмена</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
              <div className="android-composer">
                <div className="android-compose-line">
                  <AttachFileRounded />
                  <div className="android-message-input">{sent ? <span className="android-placeholder">Сообщение</span> : <TypedText cue={promptCue} time={elapsed} placeholder="Сообщение" />}</div>
                  <span className="android-send" data-enabled={!sent && elapsed >= promptCue.start}><SendRounded /></span>
                </div>
              </div>
            </div>

            <div className="android-screen android-task" data-current={stage === 'task'}>
              <div className="android-title android-editor-title">
                <span className="android-back android-pressable" data-pressed={elapsed >= phases.backFromTask && elapsed < phases.returnToChat}><ArrowBackRounded /></span>
                Задача
              </div>
              <div className="android-content android-editor">
                <p className="android-folder"><FolderOutlined /> Входящие</p>
                <p className="android-editor-heading">{taskTitle}</p>
                <div className="android-editor-actions"><StarBorderRounded /><NotesRounded /><AddRounded /><CalendarMonthOutlined /><AutoAwesomeOutlined /></div>
                <p>{taskDescription}</p>
                <div className="android-checklist">
                  <strong>Подзадачи</strong>
                  {steps.map((step) => <p key={step}><CheckBoxOutlineBlankRounded /> {step}</p>)}
                </div>
              </div>
              <div className="android-bottom-action">Выполнено</div>
            </div>

            <div className="android-screen android-workspace android-events" data-current={stage === 'events'}>
              <div className="android-title">События <SettingsOutlined /></div>
              <div className="android-calendar-tabs"><span>Месяц</span><strong>Неделя</strong><span>День</span></div>
              <div className="android-calendar-period"><ArrowBackRounded /><span>30 ноября – 6 декабря</span><ArrowForwardRounded /></div>
              <div className="android-week">
                {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((day, index) => (
                  <div key={day} data-selected={index === 5}><small>{day}</small><strong>{index || 30}</strong></div>
                ))}
              </div>
              <div className="android-content android-agenda">
                <p>Суббота, 5 декабря</p>
                <div className="android-event-row"><span /><div><strong>Выезд</strong><p>Личный календарь</p></div><time>08:30</time></div>
              </div>
              <div className="android-event-action"><AddRounded /> Новое событие</div>
            </div>
            <AndroidTaskList time={elapsed} current={stage === 'tasks'} />
            <AndroidNavigation active={workspaceTabs[stage]} target={targetTab} visible={stage !== 'note' && stage !== 'task'} />
            <div className="android-gesture" />
          </div>
        </div>
        <div className="orbit-preview-footer">
          <figcaption className="orbit-caption" aria-live="polite"><span key={stage}>{captions[stage]}</span></figcaption>
          <button type="button" className="workspace-playback orbit-playback" aria-label={label} onClick={togglePlayback}>
            {playing ? <PauseRounded fontSize="small" /> : <PlayArrowRounded fontSize="small" />}
          </button>
        </div>
      </figure>
    </section>
  )
}
