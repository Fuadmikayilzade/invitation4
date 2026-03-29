import React, { useState, useEffect, useRef } from 'react'
import { lanternDay, lanternNight, couple, dressCode, tableSetup, venue } from '../assets'
import Countdown from './Countdown'
import RSVPCard from './RSVPCard'
import VenueSection from './VenueSection'
import ProgramSection from './ProgramSection'
import PhotoShare from './PhotoShare'
import './InviteScreen.css'

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.1 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function InviteScreen({ musicPlaying, onToggleMusic }) {
  const [dark, setDark] = useState(false)
  const [scratchDone, setScratchDone] = useState(false)
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const lastPos = useRef(null)
  const totalPx = useRef(0)

  useScrollReveal()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    totalPx.current = canvas.width * canvas.height
    const g = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    g.addColorStop(0, '#6b3a1f')
    g.addColorStop(0.5, '#8B5E3C')
    g.addColorStop(1, '#b8943f')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = 'rgba(255,255,255,0.16)'
    ctx.font = 'italic 14px "Cormorant Garamond", serif'
    ctx.textAlign = 'center'
    ctx.fillText('✦  Cızaraq açın  ✦', canvas.width / 2, canvas.height / 2)
  }, [])

  const getPos = (e, canvas) => {
    const r = canvas.getBoundingClientRect()
    const t = e.touches ? e.touches[0] : e
    return { x: (t.clientX - r.left) * (canvas.width / r.width), y: (t.clientY - r.top) * (canvas.height / r.height) }
  }

  const scratch = (e) => {
    e.preventDefault()
    if (!drawing.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const pos = getPos(e, canvas)
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    if (lastPos.current) ctx.moveTo(lastPos.current.x, lastPos.current.y)
    else ctx.moveTo(pos.x, pos.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.lineWidth = 50
    ctx.lineCap = 'round'
    ctx.stroke()
    lastPos.current = pos
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let t = 0
    for (let i = 3; i < d.length; i += 4) if (d[i] < 128) t++
    if (t / totalPx.current > 0.58) setScratchDone(true)
  }

  const startScratch = (e) => { drawing.current = true; lastPos.current = null; scratch(e) }
  const stopScratch = () => { drawing.current = false; lastPos.current = null }

  return (
    <div className={`invite ${dark ? 'dark' : 'light'}`}>

      {/* Music button */}
      <button className="music-btn" onClick={onToggleMusic}>
        {musicPlaying ? '♪' : '♩'}
      </button>

      {/* ── HERO ─────────────────────────────── */}
      <section className="hero">
        <div className="hero-imgs">
          <img src={lanternDay}   alt="" className={`hero-img ${!dark ? 'active' : ''}`} />
          <img src={lanternNight} alt="" className={`hero-img ${dark  ? 'active' : ''}`} />

          {/* Toggle — emoji only */}
          <button className="toggle-btn" onClick={() => setDark(d => !d)}>
            {dark ? '☀️' : '🌙'}
          </button>
        </div>

        <div className="hero-text reveal">
          <p className="pre-title">Toy Dəvətnaməsi</p>
          <h1 className="names">
            <span>Ogtay</span>
            <span className="amp">&amp;</span>
            <span>Nigar</span>
          </h1>
          <div className="g-divider"><div className="g-diamond" /></div>
          <p className="hero-date">27 Oktyabr 2026 · Çərşənbə axşamı</p>
        </div>
      </section>

      {/* ── COUNTDOWN ────────────────────────── */}
      <div className="section reveal">
        <Countdown dark={dark} />
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── COUPLE SCRATCH ───────────────────── */}
      <div className="section reveal">
        <p className="sec-label">Gəlin &amp; Bəy</p>
        <div className="scratch-wrap">
          <img src={couple} alt="Couple" className="scratch-bg" />
          <canvas
            ref={canvasRef}
            className={`scratch-canvas ${scratchDone ? 'done' : ''}`}
            onMouseDown={startScratch} onMouseMove={scratch}
            onMouseUp={stopScratch} onMouseLeave={stopScratch}
            onTouchStart={startScratch} onTouchMove={scratch} onTouchEnd={stopScratch}
          />
          {scratchDone && <div className="scratch-badge">✦ Sevgi abidəsi ✦</div>}
        </div>
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── DRESS CODE ───────────────────────── */}
      <div className="section reveal">
        <p className="sec-label">Geyim Kodu</p>
        <div className="card">
          <img src={dressCode} alt="Dress Code" className="dc-img" />
          <div className="dc-info">
            <div className="swatches">
              {['#3d1f0d','#6b3a1f','#c49a6c','#d4b896'].map(c => (
                <span key={c} className="swatch" style={{ background: c }} />
              ))}
            </div>
            <p className="dc-title">Autumn Brown Elegance</p>
            <p className="dc-desc">
              Xanımlar: Şokolad, kakao, konyak çalarlarında möhtəşəm libas<br />
              Cənablar: Bej-qəhvəyi kostyum, ağ köynək, tünd qəhvəyi qalstuk
            </p>
            <p className="dc-note">✦ Ağ rəng geyim qəbul edilmir ✦</p>
          </div>
        </div>
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── TABLE ────────────────────────────── */}
      <div className="section reveal">
        <p className="sec-label">Ziyafət Məclisi</p>
        <div className="table-wrap">
          <img src={tableSetup} alt="Table" className="table-img" />
          <div className="table-caption">Autumn elegance — qızıl, mis &amp; kakao</div>
        </div>
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── PROGRAM ──────────────────────────── */}
      <div className="reveal">
        <ProgramSection dark={dark} />
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── RSVP ─────────────────────────────── */}
      <div className="reveal">
        <RSVPCard dark={dark} tableImg={tableSetup} />
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── PHOTO SHARE ──────────────────────── */}
      <div className="reveal">
        <PhotoShare dark={dark} />
      </div>

      <div className="ornament reveal">✦ ✦ ✦</div>

      {/* ── VENUE ────────────────────────────── */}
      <div className="reveal">
        <VenueSection venueImg={venue} dark={dark} />
      </div>

      {/* ── FOOTER ───────────────────────────── */}
      <footer className="footer reveal">
        <div className="g-divider"><div className="g-diamond" /></div>
        <p className="footer-names">Ogtay &amp; Nigar</p>
        <p className="footer-date">27 · X · MMXXVI</p>
        <p className="footer-sub">Sizinlə bu xoşbəxt günü bölüşmək arzusundayıq</p>
      </footer>
    </div>
  )
}