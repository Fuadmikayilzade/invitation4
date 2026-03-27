import React, { useState, useEffect } from 'react';
import { lanternNight, couple, dressCode, tableSetup, venue } from '../assets';
import Countdown from './Countdown';
import RSVPCard from './RSVPCard';
import VenueSection from './VenueSection';
import './NightScreen.css';

export default function NightScreen({ onLight }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 80);
  }, []);

  return (
    <div className={`night-screen ${visible ? 'visible' : ''}`}>
      {/* Stars background */}
      <div className="stars-bg">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              opacity: 0.3 + Math.random() * 0.5,
            }}
          />
        ))}
      </div>

      {/* Theme Toggle */}
      <div className="theme-toggle-bar-night">
        <button className="theme-btn-night" onClick={onLight}>☀ Gündüz</button>
        <button className="theme-btn-night active" disabled>☽ Gecə</button>
      </div>

      {/* Hero */}
      <section className="night-hero">
        <div className="night-hero-glow" />
        <img src={lanternNight} alt="Lantern Night" className="night-hero-img" />
        <div className="night-hero-text">
          <p className="night-pretitle">Toy Dəvətnaməsi</p>
          <h1 className="night-names">
            <span className="nn-first">Ogtay</span>
            <span className="nn-amp">&amp;</span>
            <span className="nn-second">Nigar</span>
          </h1>
          <div className="night-divider"><div className="night-diamond" /></div>
          <p className="night-date">27 Oktyabr 2026</p>
        </div>
      </section>

      {/* Countdown */}
      <section className="night-section">
        <Countdown dark={true} />
      </section>

      <div className="night-ornament">✦ ✦ ✦</div>

      {/* Couple */}
      <section className="night-section">
        <p className="night-label">Gəlin &amp; Bəy</p>
        <div className="night-couple-wrap">
          <img src={couple} alt="Couple" className="night-couple-img" />
          <div className="night-couple-overlay">
            <span>Ogtay &amp; Nigar · 2026</span>
          </div>
        </div>
      </section>

      <div className="night-ornament">✦ ✦ ✦</div>

      {/* Dress Code */}
      <section className="night-section">
        <p className="night-label">Geyim Kodu</p>
        <div className="night-dresscode">
          <img src={dressCode} alt="Dress Code" className="night-dresscode-img" />
          <div className="night-dresscode-text">
            <div className="dc-swatch-row-night">
              <div className="dcn-swatch" style={{ background: '#3d1f0d' }} />
              <div className="dcn-swatch" style={{ background: '#6b3a1f' }} />
              <div className="dcn-swatch" style={{ background: '#c49a6c' }} />
              <div className="dcn-swatch" style={{ background: '#d4b896' }} />
            </div>
            <p className="dcn-title">Autumn Brown Elegance</p>
            <p className="dcn-desc">
              Xanımlar: Şokolad, kakao, konyak çalarlarında möhtəşəm libas<br />
              Cənablar: Bej-qəhvəyi kostyum, ağ köynək, tünd qəhvəyi qalstuk
            </p>
            <p className="dcn-note">✦ Ağ rəng geyim qəbul edilmir ✦</p>
          </div>
        </div>
      </section>

      <div className="night-ornament">✦ ✦ ✦</div>

      {/* Table setup */}
      <section className="night-section">
        <p className="night-label">Ziyafət Məclisi</p>
        <div className="night-table-wrap">
          <img src={tableSetup} alt="Table" className="night-table-img" />
          <div className="night-table-caption">Autumn elegance — qızıl, mis &amp; kakao</div>
        </div>
      </section>

      <div className="night-ornament">✦ ✦ ✦</div>

      {/* Venue */}
      <VenueSection venueImg={venue} dark={true} />

      <div className="night-ornament">✦ ✦ ✦</div>

      {/* RSVP */}
      <RSVPCard dark={true} tableImg={tableSetup} />

      {/* Footer */}
      <footer className="night-footer">
        <div className="night-divider"><div className="night-diamond" /></div>
        <p className="nf-names">Ogtay &amp; Nigar</p>
        <p className="nf-date">27 · X · MMXXVI</p>
        <p className="nf-sub">Sizinlə bu xoşbəxt günü bölüşmək arzusundayıq</p>
      </footer>
    </div>
  );
}