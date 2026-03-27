import React, { useState, useEffect, useRef } from 'react'
import './ProgramSection.css'

const events = [
  { time: '17:30', title: 'Qonaqların Qəbulu',     desc: 'Şadlıq sarayında qarşılama',           icon: '✦' },
  { time: '18:00', title: 'Gəlin & Bəyin Gəlişi',  desc: 'Əziz cütlüyün möhtəşəm girişi',        icon: '♛' },
  { time: '18:30', title: 'Ziyafətin Açılışı',     desc: 'İlk qədəhlər, xoş sözlər',             icon: '◈' },
  { time: '19:30', title: 'İlk Rəqs',              desc: 'Gəlin & Bəyin ilk birgə rəqsi',         icon: '❧' },
  { time: '20:00', title: 'Şam Yeməyi',            desc: 'Zəngin Azərbaycan süfrəsi',             icon: '◆' },
  { time: '21:30', title: 'Tort Kəsmə Mərasimi',   desc: 'Şirinliyin simvolu',                    icon: '✦' },
  { time: '22:00', title: 'Rəqs & Əyləncə',        desc: 'Musiqi, rəqs, xatirələr',               icon: '♪' },
  { time: '00:00', title: 'Gecənin Sonu',           desc: 'Xoş xatirələrlə vidalaşma',             icon: '☽' },
]

export default function ProgramSection({ dark }) {
  const [visible, setVisible] = useState([])
  const itemRefs = useRef([])

  useEffect(() => {
    const observers = []
    itemRefs.current.forEach((el, i) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisible(v => [...v, i])
            }, i * 120)
            obs.unobserve(el)
          }
        },
        { threshold: 0.15 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  const d = dark ? 'dark' : ''

  return (
    <section className="program-section">
      <p className={`sec-label ${d}`}>Toy Proqramı</p>
      <p className={`program-date ${d}`}>27 Oktyabr 2026</p>

      <div className="program-timeline">
        {events.map((ev, i) => (
          <div
            key={i}
            ref={el => itemRefs.current[i] = el}
            className={`program-item ${visible.includes(i) ? 'show' : ''} ${i % 2 === 0 ? 'left' : 'right'}`}
          >
            {/* Timeline dot */}
            <div className={`tl-dot ${d}`}>
              <span className="tl-icon">{ev.icon}</span>
            </div>

            {/* Card */}
            <div className={`program-card ${d}`}>
              <span className={`prog-time ${d}`}>{ev.time}</span>
              <h3 className={`prog-title ${d}`}>{ev.title}</h3>
              <p className={`prog-desc ${d}`}>{ev.desc}</p>
            </div>
          </div>
        ))}

        {/* Vertical line */}
        <div className={`tl-line ${d}`} />
      </div>
    </section>
  )
}