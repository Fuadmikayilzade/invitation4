import React, { useState } from 'react'
import './RSVPCard.css'

const WP = '994104195344'

export default function RSVPCard({ dark, tableImg }) {
  const [form, setForm] = useState({ name: '', guests: '1', attending: 'yes', dietary: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [nameErr, setNameErr] = useState(false)

  const set = (f, v) => { setForm(p => ({ ...p, [f]: v })); if (f === 'name') setNameErr(false) }

  const submit = () => {
    if (!form.name.trim()) { setNameErr(true); return }
    const msg = encodeURIComponent(
      `🌸 TOY RSVP — Ogtay & Nigar\n\nAd: ${form.name}\nNəfər: ${form.guests}\n` +
      `İştirak: ${form.attending === 'yes' ? 'Bəli ✓' : 'Xeyr ✗'}\n` +
      `Qida: ${form.dietary || 'Yoxdur'}\nMesaj: ${form.message || '—'}`
    )
    window.open(`https://wa.me/${WP}?text=${msg}`, '_blank')
    setSubmitted(true)
  }

  const d = dark ? 'dark' : ''

  if (submitted) return (
    <section className="rsvp-wrap">
      <div className="ty-card" style={tableImg ? { backgroundImage: `url(${tableImg})` } : {}}>
        <div className="ty-overlay" />
        <div className="ty-body">
          <span className="ty-star">✦</span>
          <h2 className="ty-title">Təşəkkür edirik!</h2>
          <div className="g-div"><div className="g-dia" /></div>
          <p className="ty-text">Cavabınız göndərildi.<br />Sizi görməyi səbirsizliklə gözləyirik.</p>
          <p className="ty-names">Ogtay &amp; Nigar</p>
          <p className="ty-date">27 Oktyabr 2026</p>
        </div>
      </div>
    </section>
  )

  return (
    <section className="rsvp-wrap">
      <p className={`sec-label ${d}`}>İştirak Blankı</p>
      <div className={`rsvp-card ${d}`}>
        <p className={`rsvp-note ${d}`}>Zəhmət olmasa 10 Oktyabr 2026-a qədər cavab verin</p>

        <div className="rsvp-field">
          <label className={`rsvp-lbl ${d}`}>Ad Soyad *</label>
          <input className={`rsvp-inp ${d} ${nameErr ? 'err' : ''}`} type="text"
            placeholder="Adınızı daxil edin" value={form.name}
            onChange={e => set('name', e.target.value)} />
          {nameErr && <span className="rsvp-err">Ad mütləqdir</span>}
        </div>

        <div className="rsvp-field">
          <label className={`rsvp-lbl ${d}`}>Nəfər sayı</label>
          <div className="stepper">
            <button className={`step-btn ${d}`} onClick={() => set('guests', String(Math.max(1, +form.guests - 1)))}>−</button>
            <span className={`step-val ${d}`}>{form.guests}</span>
            <button className={`step-btn ${d}`} onClick={() => set('guests', String(Math.min(10, +form.guests + 1)))}>+</button>
          </div>
        </div>

        <div className="rsvp-field">
          <label className={`rsvp-lbl ${d}`}>İştirak</label>
          <div className="radio-row">
            <button className={`radio-btn ${d} ${form.attending === 'yes' ? 'sel' : ''}`}
              onClick={() => set('attending', 'yes')}>✓ Bəli, iştirak edəcəm</button>
            <button className={`radio-btn ${d} ${form.attending === 'no' ? 'sel' : ''}`}
              onClick={() => set('attending', 'no')}>✗ Təəssüf, edə bilmərəm</button>
          </div>
        </div>

        <div className="rsvp-field">
          <label className={`rsvp-lbl ${d}`}>Xüsusi qida (istəyə görə)</label>
          <input className={`rsvp-inp ${d}`} type="text" placeholder="Veqan, allergiya və s."
            value={form.dietary} onChange={e => set('dietary', e.target.value)} />
        </div>

        <div className="rsvp-field">
          <label className={`rsvp-lbl ${d}`}>Mesaj (istəyə görə)</label>
          <textarea className={`rsvp-ta ${d}`} rows={3} placeholder="Gəlin-bəyə xoş arzularınız..."
            value={form.message} onChange={e => set('message', e.target.value)} />
        </div>

        <button className={`rsvp-submit ${d}`} onClick={submit}>Göndər</button>
      </div>
    </section>
  )
}