import React, { useState, useEffect } from 'react'
import './Countdown.css'

const WEDDING = new Date('2026-10-27T17:00:00')

export default function Countdown({ dark }) {
  const [t, setT] = useState(calc())
  function calc() {
    const diff = WEDDING - new Date()
    if (diff <= 0) return { d:0,h:0,m:0,s:0 }
    return {
      d: Math.floor(diff/86400000),
      h: Math.floor((diff%86400000)/3600000),
      m: Math.floor((diff%3600000)/60000),
      s: Math.floor((diff%60000)/1000),
    }
  }
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id) }, [])
  const d = dark ? 'dark' : ''
  return (
    <div className={`countdown ${d}`}>
      <p className={`cd-title ${d}`}>Toy günə qədər</p>
      <div className="cd-units">
        {[{v:t.d,l:'Gün'},{v:t.h,l:'Saat'},{v:t.m,l:'Dəq'},{v:t.s,l:'San'}].map(({v,l},i) => (
          <React.Fragment key={l}>
            <div className="cd-unit">
              <span className={`cd-val ${d}`}>{String(v).padStart(2,'0')}</span>
              <span className={`cd-lbl ${d}`}>{l}</span>
            </div>
            {i < 3 && <span className={`cd-colon ${d}`}>:</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}