import { useCallback, useState } from 'react'
import Decorations from './components/Decorations'
import FloatingHearts from './components/FloatingHearts'
import TeddyBear from './components/TeddyBear'
import ActionButtons from './components/ActionButtons'
import SuccessPopup from './components/SuccessPopup'
import './App.css'

export default function App() {
  const [outcome, setOutcome] = useState(null)

  const openForgive = useCallback(() => setOutcome('forgive'), [])
  const openAngry = useCallback(() => setOutcome('angry'), [])
  const closePopup = useCallback(() => setOutcome(null), [])

  return (
    <>
      <main className="scene">
        <div className="atmosphere" aria-hidden="true">
          <span className="blob blob-a" />
          <span className="blob blob-b" />
          <span className="blob blob-c" />
          <Decorations />
          <FloatingHearts />
        </div>

        <section
          className="stage"
          aria-labelledby="plea"
          inert={outcome ? true : undefined}
        >
          <h1 id="plea" className="whisper">
            <span className="whisper-heart" aria-hidden="true">
              ♡
            </span>
            please?
            <span className="whisper-heart" aria-hidden="true">
              ♡
            </span>
          </h1>

          <TeddyBear mood="pleading" showOrbit showCloud />
          <ActionButtons onForgive={openForgive} onAngry={openAngry} />
        </section>
      </main>

      {outcome && <SuccessPopup variant={outcome} onClose={closePopup} />}
    </>
  )
}
