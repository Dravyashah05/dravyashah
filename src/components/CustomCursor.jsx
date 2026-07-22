import { useEffect, useState } from 'react'
import useMousePosition from '../hooks/useMousePosition'
import './CustomCursor.css'

export default function CustomCursor() {
  const { x, y } = useMousePosition()
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onMove = () => {
      if (!visible) setVisible(true)
    }
    window.addEventListener('mousemove', onMove, { once: true })

    const add = () => setHovered(true)
    const remove = () => setHovered(false)

    const interactives = document.querySelectorAll(
      'a, button, input, textarea, select, .skill-card, .project-card, .timeline article, .detail-panel, .avatar-wrapper',
    )
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', add)
      el.addEventListener('mouseleave', remove)
    })

    return () => {
      window.removeEventListener('mousemove', onMove)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', add)
        el.removeEventListener('mouseleave', remove)
      })
    }
  }, [visible])

  return (
    <>
      {/* Core dot */}
      <div
        className={`cursor-dot${hovered ? ' cursor-dot--grow' : ''}${visible ? ' cursor-dot--visible' : ''}`}
        style={{ left: x, top: y }}
      />
      {/* Outer ring */}
      <div
        className={`cursor-ring${hovered ? ' cursor-ring--hover' : ''}${visible ? ' cursor-ring--visible' : ''}`}
        style={{ left: x, top: y }}
      />
    </>
  )
}

