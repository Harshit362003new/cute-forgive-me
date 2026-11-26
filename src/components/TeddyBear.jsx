import { useId } from 'react'
import './TeddyBear.css'

const LABELS = {
  pleading: 'Teddy bear with pleading eyes',
  crying: 'Crying teddy bear',
  happy: 'Happy teddy bear',
}

const ORBIT_HEARTS = ['💗', '💖', '💕', '🩷', '💗', '✨', '💖', '💕']

function Orbit() {
  return (
    <div className="orbit" aria-hidden="true">
      {ORBIT_HEARTS.map((heart, index) => {
        const angle = (360 / ORBIT_HEARTS.length) * index
        return (
          <span
            key={`${heart}-${index}`}
            className="orbit-slot"
            style={{ '--a': `${angle}deg`, '--heart-size': index % 2 ? '15px' : '18px' }}
          >
            <span className="orbit-upright">
              <span className="orbit-heart-face">{heart}</span>
            </span>
          </span>
        )
      })}
    </div>
  )
}

function Tear({ dripping = false }) {
  return (
    <g className={dripping ? 'tear tear-drip' : 'tear'}>
      <path d="M4 0 C8.2 7 8.2 13 4 20 C-0.2 13 -0.2 7 4 0Z" fill="#8FD4FF" />
      <ellipse cx="2.7" cy="6" rx="1.2" ry="2.1" fill="#fff" opacity="0.85" />
    </g>
  )
}

function Face({ mood }) {
  const worriedMouth = mood === 'crying'
    ? 'M88 136 Q100 128 112 136'
    : 'M90 132 Q100 140 110 132'

  if (mood === 'happy') {
    return (
      <g className="face">
        <ellipse className="blush" cx="58" cy="118" rx="11" ry="6.5" />
        <ellipse className="blush" cx="142" cy="118" rx="11" ry="6.5" />
        <ellipse cx="100" cy="124" rx="30" ry="22" fill="#fff6ee" />
        <path className="happy-eye" d="M68 98 Q78 110 88 98" />
        <path className="happy-eye" d="M112 98 Q122 110 132 98" />
        <ellipse cx="100" cy="120" rx="8" ry="6" fill="#e56b90" />
        <ellipse cx="97.5" cy="118" rx="2" ry="1.2" fill="#fff" opacity="0.7" />
        <path className="mouth" d="M86 132 Q100 148 114 132" />
      </g>
    )
  }

  return (
    <g className="face">
      <ellipse className="blush" cx="56" cy="118" rx="11" ry="6.5" />
      <ellipse className="blush" cx="144" cy="118" rx="11" ry="6.5" />
      <ellipse cx="100" cy="126" rx="30" ry="21" fill="#fff6ee" />
      <path className="brow" d="M64 80 Q76 72 88 82" />
      <path className="brow" d="M112 82 Q124 72 136 80" />
      <g className="teddy-eye">
        <ellipse cx="78" cy="98" rx="10.5" ry="13" fill="#3a2a32" />
        <circle cx="81.5" cy="93" r="3.4" fill="#fff" />
        <circle cx="75.2" cy="102.5" r="1.6" fill="#fff" opacity="0.85" />
      </g>
      <g className="teddy-eye eye-delay">
        <ellipse cx="122" cy="98" rx="10.5" ry="13" fill="#3a2a32" />
        <circle cx="125.5" cy="93" r="3.4" fill="#fff" />
        <circle cx="119.2" cy="102.5" r="1.6" fill="#fff" opacity="0.85" />
      </g>
      <ellipse cx="100" cy="120" rx="7.5" ry="5.5" fill="#e56b90" />
      <ellipse cx="97.6" cy="118.2" rx="2" ry="1.2" fill="#fff" opacity="0.65" />
      <path className="mouth" d={worriedMouth} />
      {mood === 'crying' ? (
        <>
          <g transform="translate(62, 112)">
            <Tear dripping />
          </g>
          <g transform="translate(128, 112)">
            <g className="tear-delay">
              <Tear dripping />
            </g>
          </g>
        </>
      ) : (
        <g transform="translate(130, 110)">
          <Tear />
        </g>
      )}
    </g>
  )
}

export default function TeddyBear({
  mood = 'pleading',
  showOrbit = false,
  showCloud = false,
  className = '',
}) {
  const rawId = useId().replace(/:/g, '')
  const furId = `fur-${rawId}`
  const heartId = `heart-${rawId}`

  return (
    <div className={`teddy-scene ${className}`.trim()}>
      <div className="teddy-pivot">
        {showOrbit && <Orbit />}
        <svg
          className="teddy-svg"
          viewBox="0 0 200 246"
          role="img"
          aria-label={LABELS[mood] ?? LABELS.pleading}
        >
          <defs>
            <radialGradient id={furId} cx="38%" cy="32%" r="75%">
              <stop offset="0%" stopColor="#FFE0C2" />
              <stop offset="48%" stopColor="#F3C39A" />
              <stop offset="100%" stopColor="#E3A56E" />
            </radialGradient>
            <linearGradient id={heartId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF7AAA" />
              <stop offset="100%" stopColor="#F0226E" />
            </linearGradient>
          </defs>

          <ellipse className="ground-shadow" cx="100" cy="234" rx="58" ry="8" />

          <g className="teddy-bob">
            <ellipse cx="68" cy="222" rx="20" ry="12" fill="#E7B184" />
            <ellipse cx="132" cy="222" rx="20" ry="12" fill="#E7B184" />
            <ellipse cx="100" cy="186" rx="66" ry="50" fill={`url(#${furId})`} />
            <ellipse cx="100" cy="198" rx="36" ry="30" fill="#FFF3E6" />

            <ellipse cx="40" cy="176" rx="22" ry="15" fill="#F0C4A0" transform="rotate(24 40 176)" />
            <ellipse cx="160" cy="176" rx="22" ry="15" fill="#F0C4A0" transform="rotate(-24 160 176)" />

            <circle cx="54" cy="64" r="26" fill="#E8B184" />
            <circle cx="146" cy="64" r="26" fill="#E8B184" />
            <circle cx="54" cy="64" r="14" fill="#F3A898" />
            <circle cx="146" cy="64" r="14" fill="#F3A898" />

            <circle cx="100" cy="104" r="58" fill={`url(#${furId})`} />
            <ellipse cx="82" cy="82" rx="22" ry="13" fill="#fff" opacity="0.28" />

            <g transform="translate(136, 48)">
              <ellipse cx="-12" cy="2" rx="12" ry="8" fill="#FF4F88" transform="rotate(-24)" />
              <ellipse cx="12" cy="2" rx="12" ry="8" fill="#FF4F88" transform="rotate(24)" />
              <ellipse cx="-12" cy="4" rx="7" ry="5" fill="#FF7AAA" transform="rotate(-24)" />
              <ellipse cx="12" cy="4" rx="7" ry="5" fill="#FF7AAA" transform="rotate(24)" />
              <circle r="4.5" fill="#D41468" />
            </g>

            <Face mood={mood} />

            <circle cx="72" cy="172" r="14" fill="#F6C9A6" />
            <circle cx="128" cy="172" r="14" fill="#F6C9A6" />
            <g transform="translate(82, 150) scale(1.55)">
              <path
                className="teddy-heart"
                fill={`url(#${heartId})`}
                d="M12 21C12 21 3.2 14.6 3.2 9.2 3.2 6.2 5.5 4 8.4 4c1.7 0 3.1 1 3.6 2.2C12.5 5 13.9 4 15.6 4c2.9 0 5.2 2.2 5.2 5.2C20.8 14.6 12 21 12 21z"
              />
            </g>
          </g>
        </svg>
      </div>
      {showCloud && <div className="cloud" aria-hidden="true" />}
    </div>
  )
}
