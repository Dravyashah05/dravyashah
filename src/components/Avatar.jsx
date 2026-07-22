import { useRef } from 'react'
import avatarImage from '../assets/hero.png'
import './Avatar.css'

export default function Avatar() {
  const wrapperRef = useRef(null)

  const handleMouseMove = (e) => {
    const rect = wrapperRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    wrapperRef.current?.style.setProperty('--ax', px)
    wrapperRef.current?.style.setProperty('--ay', py)
  }

  const handleMouseLeave = () => {
    wrapperRef.current?.style.setProperty('--ax', 0)
    wrapperRef.current?.style.setProperty('--ay', 0)
  }

  return (
    <div
      className="avatar-wrapper"
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="avatar-glow" aria-hidden="true" />
      <img
        className="avatar-img"
        src={avatarImage}
        alt="Dravya Shah — Front-End & Shopify Developer"
        width="400"
        height="400"
        loading="eager"
      />
    </div>
  )
}

