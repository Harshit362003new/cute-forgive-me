import './FloatingHearts.css'

const DEFAULT_GLYPHS = ['💗', '💖', '💕', '💓', '🩷', '💘']

function buildHearts(count, glyphs) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${(index * 37 + (index % 3) * 5) % 100}%`,
    delay: `${-(index * 0.65)}s`,
    duration: `${9 + (index % 7)}s`,
    size: `${14 + (index % 5) * 7}px`,
    opacity: 0.28 + (index % 4) * 0.12,
    drift: `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 5) * 4)}px`,
    glyph: glyphs[index % glyphs.length],
  }))
}

export default function FloatingHearts({ dense = false, symbols }) {
  const glyphs = symbols ?? DEFAULT_GLYPHS
  const hearts = buildHearts(dense ? 30 : 16, glyphs)

  return (
    <div className={`floating-layer${dense ? ' floating-layer-dense' : ''}`} aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            '--left': heart.left,
            '--delay': heart.delay,
            '--duration': heart.duration,
            '--size': heart.size,
            '--opacity': heart.opacity,
            '--drift': heart.drift,
          }}
        >
          {heart.glyph}
        </span>
      ))}
    </div>
  )
}
