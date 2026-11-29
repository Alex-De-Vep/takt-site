import AccessTimeRounded from '@mui/icons-material/AccessTimeRounded'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import NotesRounded from '@mui/icons-material/NotesRounded'
import RadioButtonUnchecked from '@mui/icons-material/RadioButtonUnchecked'
import TaskAltRounded from '@mui/icons-material/TaskAltRounded'
import { useState } from 'react'
import { dayScenarios } from '../config/day-scenarios'
import type { DayScenario } from '../config/day-scenarios'

const scenarioIds: DayScenario[] = ['work', 'personal']

export function ScenariosSection() {
  const [selected, setSelected] = useState<DayScenario>('work')
  const scenario = dayScenarios[selected]

  return (
    <section className="shell content-section scenarios" id="features" aria-labelledby="scenarios-title">
      <div className="scenarios-heading">
        <h2 id="scenarios-title">Как идея становится планом</h2>
        <div className="scenario-switch" role="group" aria-label="Сценарии использования">
          {scenarioIds.map((id) => (
            <button
              type="button"
              key={id}
              aria-pressed={selected === id}
              aria-controls="scenario-example"
              onClick={() => setSelected(id)}
            >
              {dayScenarios[id].label}
            </button>
          ))}
        </div>
      </div>
      <div className="scenario-grid" id="scenario-example" aria-live="polite">
        <article className="scenario-card scenario-notes">
          <p className="scenario-kind"><NotesRounded fontSize="small" /> Заметка</p>
          <h3>{scenario.noteTitle}</h3>
          <p>{scenario.note}</p>
        </article>
        <article className="scenario-card scenario-tasks">
          <p className="scenario-kind"><TaskAltRounded fontSize="small" /> Задача на сегодня</p>
          <h3>{scenario.taskTitle}</h3>
          <ul className="scenario-checklist">
            {scenario.steps.map((step) => (
              <li key={step}><RadioButtonUnchecked fontSize="inherit" /> {step}</li>
            ))}
          </ul>
          <p className="scenario-deadline"><AccessTimeRounded fontSize="small" /> Срок · {scenario.deadline}</p>
        </article>
        <article className="scenario-card scenario-calendar">
          <p className="scenario-kind"><CalendarMonthOutlined fontSize="small" /> Время в календаре</p>
          <h3>{scenario.eventTitle}</h3>
          <p className="scenario-time">{scenario.time}</p>
          <p>{scenario.schedule}</p>
        </article>
      </div>
    </section>
  )
}
