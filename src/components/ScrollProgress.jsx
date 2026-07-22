import useScrollProgress from '../hooks/useScrollProgress'
import './ScrollProgress.css'

export default function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div className="scroll-progress" role="progressbar" aria-label="Scroll progress" aria-valuenow={Math.round(progress * 100)}>
      <div className="scroll-progress__bar" style={{ width: `${progress * 100}%` }} />
    </div>
  )
}

