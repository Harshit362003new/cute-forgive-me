import './Decorations.css'

const FLOWERS = [
  { className: 'flower f1', petal: '#FFB3D4', center: '#FFE08A', delay: '0s', duration: '5.4s' },
  { className: 'flower f2', petal: '#FF8FBE', center: '#FFF1A8', delay: '-1.2s', duration: '6.2s' },
  { className: 'flower f3', petal: '#FFD0E6', center: '#FFD56A', delay: '-2s', duration: '5s' },
  { className: 'flower f4', petal: '#FF9EC8', center: '#FFE9A0', delay: '-0.6s', duration: '6.8s' },
  { className: 'flower f5', petal: '#FFC2DC', center: '#FFF4B8', delay: '-2.6s', duration: '5.6s' },
  { className: 'flower f6', petal: '#FF7AAA', center: '#FFE08A', delay: '-1.6s', duration: '7s' },
]

const SPARKLES = [
  { top: '10%', left: '22%', size: '16px', delay: '0s' },
  { top: '18%', left: '78%', size: '12px', delay: '0.4s' },
  { top: '30%', left: '8%', size: '10px', delay: '1.1s' },
  { top: '26%', left: '90%', size: '18px', delay: '0.2s' },
  { top: '62%', left: '12%', size: '14px', delay: '1.6s' },
  { top: '70%', left: '86%', size: '11px', delay: '0.8s' },
  { top: '46%', left: '6%', size: '9px', delay: '2s' },
  { top: '14%', left: '48%', size: '12px', delay: '1.3s' },
  { top: '78%', left: '28%', size: '10px', delay: '0.6s' },
  { top: '80%', left: '70%', size: '15px', delay: '1.8s' },
]

function Flower({ petal, center, className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 64 64" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <ellipse
          key={index}
          cx="32"
          cy="14"
          rx="8"
          ry="14"
          fill={petal}
          transform={`rotate(${index * 60} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="7.5" fill={center} />
      <circle cx="29.5" cy="29.5" r="2.2" fill="#fff" opacity="0.85" />
    </svg>
  )
}

function Sparkle({ style }) {
  return (
    <svg className="sparkle" style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#FFD56A"
        d="M12 0.8 14.1 8.6 22.2 12 14.1 15.4 12 23.2 9.9 15.4 1.8 12 9.9 8.6Z"
      />
      <path
        fill="#fff"
        opacity="0.85"
        d="M12 6.2 13 10.2 17 12 13 13.8 12 17.8 11 13.8 7 12 11 10.2Z"
      />
    </svg>
  )
}

export default function Decorations({ popup = false, rich = false }) {
  const flowers = rich ? FLOWERS : FLOWERS.slice(0, popup ? 4 : 6)

  return (
    <div className={`decorations${popup ? ' decorations-popup' : ''}${rich ? ' decorations-rich' : ''}`}>
      {flowers.map((flower) => (
        <Flower
          key={flower.className}
          className={flower.className}
          petal={flower.petal}
          center={flower.center}
          style={{ '--delay': flower.delay, '--duration': flower.duration }}
        />
      ))}
      {SPARKLES.map((sparkle) => (
        <Sparkle
          key={`${sparkle.top}-${sparkle.left}`}
          style={{
            top: sparkle.top,
            left: sparkle.left,
            '--size': sparkle.size,
            '--delay': sparkle.delay,
          }}
        />
      ))}
    </div>
  )
}
