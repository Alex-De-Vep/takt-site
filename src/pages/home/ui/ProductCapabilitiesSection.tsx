import DevicesRounded from '@mui/icons-material/DevicesRounded'
import FolderOpenRounded from '@mui/icons-material/FolderOpenRounded'
import LabelOutlined from '@mui/icons-material/LabelOutlined'
import MicNoneRounded from '@mui/icons-material/MicNoneRounded'
import NotificationsNoneRounded from '@mui/icons-material/NotificationsNoneRounded'
import VideoCallOutlined from '@mui/icons-material/VideoCallOutlined'
import WidgetsOutlined from '@mui/icons-material/WidgetsOutlined'
import reviewPreview from './screenshots/capabilities/review.webp'
import widgetsPreview from './screenshots/capabilities/widgets.webp'
import labelsPreview from './screenshots/capabilities/labels.webp'
import voicePreview from './screenshots/capabilities/voice.webp'
import callPreview from './screenshots/capabilities/call.webp'
import macPreview from './screenshots/capabilities/sync-mac.webp'
import androidPreview from './screenshots/capabilities/sync-android.webp'
import contextPreview from './screenshots/capabilities/context.webp'
import './product-capabilities.css'

const capabilities = [
  {
    title: 'Напоминание проверить задачи',
    description: 'Выбери время, чтобы свериться с планами. Например, в 09:00 по будням, чтобы начать день с обзора дел.',
    platform: 'macOS',
    tone: 'violet',
    Icon: NotificationsNoneRounded,
    visuals: [{ src: reviewPreview, width: 1014, height: 347, alt: 'В настройках Takt включено напоминание проверить задачи в 09:00. Ниже есть переключатель для будних дней.' }],
  },
  {
    title: 'Виджеты на рабочем столе',
    description: 'Держи задачи на сегодня перед глазами. Открывай новую заметку или событие прямо из виджета.',
    platform: 'macOS',
    tone: 'mint',
    visualLayout: 'widgets',
    Icon: WidgetsOutlined,
    visuals: [{ src: widgetsPreview, width: 580, height: 512, alt: 'Виджеты Takt «Сегодня», «Создать заметку» и «Создать событие».' }],
  },
  {
    title: 'Цветные ярлыки',
    description: 'Отмечай задачи и заметки цветными ярлыками. Например, собери материалы для встречи под ярлыком «Обсудить» и найди их одним фильтром.',
    platform: 'macOS',
    tone: 'violet',
    Icon: LabelOutlined,
    visuals: [{ src: labelsPreview, width: 1170, height: 250, alt: 'Заметка «Встреча в студии» помечена голубым ярлыком «Обсудить».' }],
  },
  {
    title: 'Запись живой встречи',
    description: 'Запиши разговор с микрофона устройства прямо в заметку, даже без сети. Позже добавь расшифровку к материалам встречи.',
    platform: 'macOS и Android',
    tone: 'mint',
    Icon: MicNoneRounded,
    visuals: [{ src: voicePreview, width: 1100, height: 408, alt: 'В заметке «Встреча в студии» идёт запись с микрофона.' }],
  },
  {
    title: 'Запись онлайн-звонка',
    description: 'Выбери вкладку встречи в Chrome и запиши её звук. Подключи микрофон, чтобы на записи был и твой голос.',
    platform: 'macOS',
    tone: 'blue',
    Icon: VideoCallOutlined,
    visuals: [{ src: callPreview, width: 1100, height: 408, alt: 'В заметке «Созвон по проекту» видны индикаторы звука вкладки и микрофона.' }],
  },
  {
    title: 'Синхронизация между устройствами',
    description: 'Войди в один аккаунт Takt на Mac и Android. Задачи и заметки будут на обоих устройствах, а правки без сети отправятся после подключения.',
    platform: 'macOS и Android',
    tone: 'blue',
    visualLayout: 'devices',
    Icon: DevicesRounded,
    visuals: [
      { src: macPreview, width: 780, height: 585, alt: 'Демонстрационная задача с чек-листом в Takt для macOS.' },
      { src: androidPreview, width: 540, height: 990, alt: 'Та же демонстрационная задача с чек-листом в Takt для Android.' },
    ],
  },
  {
    title: 'Контекст для ИИ-чата',
    description: 'Прикрепи задачу, заметку или целую папку. Попроси ассистента разобрать материалы папки, предложить новые задачи и сохранить итоги как заметку в той же папке.',
    platform: 'macOS',
    tone: 'violet',
    Icon: FolderOpenRounded,
    visuals: [{ src: contextPreview, width: 926, height: 407, alt: 'К сообщению в чате Takt прикреплены папка «Проекты» и заметка «Подготовка к встрече».' }],
  },
]

export function ProductCapabilitiesSection() {
  return (
    <section className="shell content-section product-capabilities" id="capabilities" aria-labelledby="capabilities-title">
      <h2 id="capabilities-title">Что ещё умеет Takt</h2>
      <ul className="capability-list" role="list">
        {capabilities.map(({ title, description, platform, tone, visualLayout, Icon, visuals }) => (
          <li className="capability-card" key={title} data-tone={tone}>
            <div className="capability-copy">
              <p className="capability-platform"><Icon fontSize="small" /> {platform}</p>
              <h3>{title}</h3>
              <p className="capability-description">{description}</p>
            </div>
            <figure className="capability-visual" data-layout={visualLayout}>
              {visuals.map(visual => <img key={visual.src} {...visual} loading="lazy" decoding="async" />)}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
