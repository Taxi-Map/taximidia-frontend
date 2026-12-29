import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { LedPanel } from './LedPanel'
import { cores, Simulator } from './Simulator'

type Props = { message: string; onMessage: (value: string) => void }

export function Hero({ message, onMessage }: Props) {
  const [color, setColor] = useState(cores[0][1])
  const [image, setImage] = useState<ImageBitmap | null>(null)

  useEffect(() => () => image?.close(), [image])

  return (
    <section className="hero" id="topo">
      <div className="hero-sky">
        <div className="panel">
          <LedPanel text={message.trim() || 'O seu anúncio aqui'} color={color} image={image} />
          <Simulator
            message={message}
            onMessage={onMessage}
            color={color}
            onColor={setColor}
            image={image}
            onImage={setImage}
          />
        </div>
      </div>

      <div className="van">
        <svg className="van-rear" viewBox="0 0 90 142" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 142 16 30C19 10 30 0 50 0h40v142Z" fill="#fff" />
          <path d="M84 28h6v102H66c-9 0-14-5-12-14l12-74c2-9 8-14 18-14Z" fill="#14212e" />
        </svg>
        <div className="van-roof" />
        <div className="van-windows" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <svg className="van-cab" viewBox="0 0 260 142" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 0h62c18 0 30 5 42 18l112 124H0Z" fill="#fff" />
          <path d="M10 28h46c9 0 15 3 21 10l64 82c4 6 2 10-5 10H10Z" fill="#14212e" />
          <path d="M88 26c4 0 8 2 12 6l92 100h-26c-6 0-10-2-14-7L82 34c-4-5-1-8 6-8Z" fill="#2c4a63" />
          <path d="M112 45l64 77h-14L98 40Z" fill="#4d7596" />
        </svg>
        <div className="van-side" />
        <h1>O seu anúncio anda por Luanda.</h1>
        <div className="van-copy">
          <p>
            Os candongueiros sempre levaram dicas nas traseiras. Agora levam a sua marca num painel LED no tejadilho, nas
            zonas e às horas que escolher.
          </p>
          <div className="actions">
            <Button asChild className="max-[540px]:flex-1 max-[540px]:px-[0.6em] max-[540px]:py-[0.8em] max-[540px]:text-[15px]">
              <a href="#contacto">Quero anunciar</a>
            </Button>
            <Button asChild variant="outline" className="max-[540px]:flex-1 max-[540px]:px-[0.6em] max-[540px]:py-[0.8em] max-[540px]:text-[15px]">
              <a href="#frotas">Tenho uma frota</a>
            </Button>
          </div>
        </div>
        <div className="van-nose" aria-hidden="true">
          <span className="beam" />
          <span className="headlight" />
          <span className="bumper" />
        </div>
        <span className="exhaust" aria-hidden="true" />
        <span className="smoke" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <Wheel className="rear" />
        <Wheel className="front" />
      </div>
      <div className="road" aria-hidden="true" />
    </section>
  )
}

function Wheel({ className }: { className: string }) {
  return (
    <svg className={`wheel ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill="#0f1720" />
      <circle cx="50" cy="50" r="30" fill="#c9d3dc" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse key={angle} cx="50" cy="31" rx="5" ry="7" fill="#3a4753" transform={`rotate(${angle} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="8" fill="#3a4753" />
    </svg>
  )
}
