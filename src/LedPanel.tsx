import { useEffect, useRef } from 'react'

// Proporção 3:1, a mesma do painel real. Cada píxel do canvas é um LED.
const COLS = 120
const ROWS = 40
const FONT = '800 27px "Archivo Variable", Arial, sans-serif'

type Props = { text: string; color: string; image: ImageBitmap | null }

export function LedPanel({ text, color, image }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = 0
    let x = 6
    let visible = true
    let cancelled = false

    const clear = () => {
      ctx.fillStyle = '#070a0e'
      ctx.fillRect(0, 0, COLS, ROWS)
    }

    const start = () => {
      if (cancelled) return
      if (image) {
        clear()
        const scale = Math.max(COLS / image.width, ROWS / image.height)
        const w = image.width * scale
        const h = image.height * scale
        ctx.drawImage(image, (COLS - w) / 2, (ROWS - h) / 2, w, h)
        return
      }
      ctx.font = FONT
      ctx.textBaseline = 'middle'
      const width = ctx.measureText(text).width
      const fits = width <= COLS - 6

      const draw = () => {
        clear()
        ctx.fillStyle = color
        if (fits || still) {
          // Sem movimento, o texto comprido encolhe para caber no painel.
          ctx.textAlign = 'center'
          ctx.fillText(text, COLS / 2, ROWS / 2 + 2, COLS - 6)
        } else {
          ctx.textAlign = 'left'
          ctx.fillText(text, x, ROWS / 2 + 2)
        }
      }
      draw()
      if (fits || still) return

      const tick = (now: number) => {
        if (!visible) return
        if (now - last > 28) {
          last = now
          x -= 1
          if (x < -width) x = COLS
          draw()
        }
        frame = requestAnimationFrame(tick)
      }
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        cancelAnimationFrame(frame)
        if (visible) frame = requestAnimationFrame(tick)
      })
      observer.observe(canvas)
    }

    let observer: IntersectionObserver | undefined
    document.fonts.load(FONT, text).then(start, start)
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer?.disconnect()
    }
  }, [text, color, image])

  return (
    <div className="led">
      <canvas
        ref={ref}
        width={COLS}
        height={ROWS}
        role="img"
        aria-label={image ? 'Painel LED com a sua imagem' : `Painel LED com a mensagem: ${text}`}
      />
    </div>
  )
}
