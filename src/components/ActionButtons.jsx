import Button from './Button'
import './ActionButtons.css'

export default function ActionButtons({ onForgive, onAngry }) {
  return (
    <div className="actions">
      <Button variant="forgive" onClick={onForgive} aria-haspopup="dialog" translate="no">
        forgive me 🥺💗
      </Button>
      <Button variant="angry" onClick={onAngry} aria-haspopup="dialog" translate="no">
        I am pissed and don't wanna talk to you 😤
      </Button>
    </div>
  )
}
