import { useEffect, useMemo, useRef } from 'react'
import Decorations from './Decorations'
import FloatingHearts from './FloatingHearts'
import TeddyBear from './TeddyBear'
import './SuccessPopup.css'

const MESSAGES = {
  forgive: 'THANK YOU FOR FORGIVING ME! 💖',
  angry: 'THANK YOU FOR FORGIVING ME ANYWAY! I LOVE YOUUU! 💗',
}

const HEARTS = ['💗', '💖', '💕', '💓', '🩷']
const FLOWERS = ['🌸', '🌷', '💮']

function makeBurst(variant) {
  const rings = variant === 'angry'
    ? [
        { count: 26, distance: 130, delay: 0, scale: 1 },
        { count: 34, distance: 230, delay: 0.12, scale: 1.15 },
        { count: 28, distance: 330, delay: 0.24, scale: 1.35 },
      ]
    : [
        { count: 20, distance: 140, delay: 0, scale: 1 },
        { count: 16, distance: 220, delay: 0.1, scale: 1.05 },
      ]

  const particles = []
  let id = 0

  rings.forEach((ring) => {
    for (let index = 0; index < ring.count; index += 1) {
      const angle = (Math.PI * 2 * index) / ring.count + ring.delay * 3
      const distance = ring.distance + ((index * 13) % 40)
      const kind = index % 5 === 0 ? 'flower' : index % 3 === 0 ? 'sparkle' : 'heart'
      const glyph = kind === 'flower'
        ? FLOWERS[index % FLOWERS.length]
        : kind === 'sparkle'
          ? '✨'
          : HEARTS[index % HEARTS.length]

      particles.push({
        id: id++,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance * 0.78,
        rot: (index * 37) % 360,
        delay: ring.delay + (index % 8) * 0.025,
        size: (14 + (index % 5) * 6) * ring.scale,
        glyph,
      })
    }
  })

  return particles
}

export default function SuccessPopup({ variant, onClose }) {
  const dialogRef = useRef(null)
  const particles = useMemo(() => makeBurst(variant), [variant])
  const message = MESSAGES[variant] ?? MESSAGES.forgive
  const isAngry = variant === 'angry'

  useEffect(() => {
    const previouslyFocused = document.activeElement
    dialogRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  return (
    <div
      className={`overlay overlay-${variant}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="thanks-title"
      tabIndex={-1}
      ref={dialogRef}
    >
      <Decorations popup rich={isAngry} />
      <FloatingHearts
        dense={isAngry}
        symbols={isAngry ? ['💗', '💖', '🌸', '✨', '💕', '🌷', '🩷', '💓'] : ['💗', '💖', '✨', '💕']}
      />

      <div className="popup-burst" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="particle"
            style={{
              '--x': `${particle.x}px`,
              '--y': `${particle.y}px`,
              '--rot': `${particle.rot}deg`,
              '--delay': `${particle.delay}s`,
              '--size': `${particle.size}px`,
            }}
          >
            {particle.glyph}
          </span>
        ))}
      </div>

      <div className="popup-content">
        <TeddyBear mood={isAngry ? 'crying' : 'happy'} className="teddy-popup" />
        <h2 id="thanks-title" className="popup-message" translate="no">
          {message}
        </h2>
      </div>

      <button type="button" className="popup-close" onClick={onClose}>
        Close
      </button>
    </div>
  )
}
