import DownloadRounded from '@mui/icons-material/DownloadRounded'
import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { useEffect, useRef, useState } from 'react'
import movingDemo from './demo/moving-demo.mp4'
import movingDemoPoster from './demo/moving-demo-poster.jpg'

function playDemo(video: HTMLVideoElement) {
  void video.play().catch(() => {
    // The play button remains available if the browser rejects playback.
  })
}

export function HeroSection() {
  const demoRef = useRef<HTMLVideoElement>(null)
  const allowAutoplay = useRef(true)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = demoRef.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return

      observer.disconnect()
      if (allowAutoplay.current) playDemo(video)
    }, { threshold: 0.25 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const playbackLabel = isPlaying ? 'Приостановить демонстрацию' : 'Воспроизвести демонстрацию'

  function togglePlayback() {
    const video = demoRef.current
    if (!video) return

    allowAutoplay.current = false
    if (video.paused) {
      playDemo(video)
    } else {
      video.pause()
    }
  }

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
          <div className="workspace-stage">
            <div className="workspace-pulses" aria-hidden="true" data-playing={isPlaying}>
              <span />
              <span />
              <span />
              <span />
            </div>
            <video
              ref={demoRef}
              id="moving-demo"
              className="workspace-video"
              src={movingDemo}
              poster={movingDemoPoster}
              width="1600"
              height="824"
              aria-label="Демонстрация Takt. Подготовка к переезду"
              preload="none"
              muted
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <a href={movingDemo}>Открыть видео о подготовке к переезду</a>
            </video>
          </div>
          <button
            type="button"
            className="workspace-playback"
            aria-label={playbackLabel}
            aria-controls="moving-demo"
            onClick={togglePlayback}
          >
            {isPlaying ? <PauseRounded fontSize="small" /> : <PlayArrowRounded fontSize="small" />}
          </button>
        </figure>
      </div>
    </section>
  )
}
