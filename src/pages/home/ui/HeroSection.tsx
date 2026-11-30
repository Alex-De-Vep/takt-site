import DownloadRounded from '@mui/icons-material/DownloadRounded'
import { useEffect, useRef } from 'react'
import movingDemo from './demo/moving-demo.mp4'
import movingDemoPoster from './demo/moving-demo-poster.jpg'

export function HeroSection() {
  const demoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = demoRef.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return

      observer.disconnect()
      void video.play().catch(() => {
        // The native controls can start playback when autoplay is blocked.
      })
    }, { threshold: 0.25 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-copy">
        <h1 id="hero-title">Сделай первый шаг.<br /> <span>Найди свой ритм&nbsp;в&nbsp;жизни</span></h1>
        <p>От идеи к задаче в своём темпе. Записывай мысли, разбивай дела на шаги с ассистентом и выделяй время в календаре.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#download">
            <DownloadRounded fontSize="small" /> Скачать
          </a>
          <a className="button button-outline" href="#features">Подробнее</a>
        </div>
        <p className="hero-platforms">Для macOS и Android</p>
      </div>
      <div className="shell">
        <figure className="workspace-preview">
          <video
            ref={demoRef}
            className="workspace-video"
            src={movingDemo}
            poster={movingDemoPoster}
            width="1600"
            height="824"
            aria-label="Демонстрация Takt. Подготовка к переезду"
            preload="none"
            controls
            muted
            playsInline
          >
            <a href={movingDemo}>Открыть видео о подготовке к переезду</a>
          </video>
        </figure>
      </div>
    </section>
  )
}
