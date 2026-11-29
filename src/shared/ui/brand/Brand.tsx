import taktIcon from './tasks-icon-preview.png'
import './brand.css'

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Takt, в начало страницы">
      <img src={taktIcon} width="42" height="42" alt="" />
      <span>Takt</span>
    </a>
  )
}
