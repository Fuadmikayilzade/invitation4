import React, { useState, useEffect, useRef } from 'react';
import { lanternDay, couple, dressCode, tableSetup, venue } from '../assets';
import Countdown from './Countdown';
import RSVPCard from './RSVPCard';
import VenueSection from './VenueSection';
import './DayScreen.css';

export default function DayScreen({ onDark }) {
  const [visible, setVisible] = useState(false);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef(null);
  const scratchedPixels = useRef(0);
  const totalPixels = useRef(0);

  useEffect(() => {
    setTimeout(() => setVisible(true), 80);
  }, []);

  // Scratch card canvas setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    totalPixels.current = canvas.width * canvas.height;

    // Brown-gold overlay
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#6b3a1f');
    grad.addColorStop(0.4, '#8B5E3C');
    grad.addColorStop(1, '#b8943f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Text on scratch layer
    ctx.fillStyle = 'rgba(255,255,255,0.15)';
    ctx.font = 'italic 15px "Cormorant Garamond", serif';
    ctx.textAlign = 'center';
    ctx.fillText('Poza görüntüsünü açmaq üçün cızın ✦', canvas.width / 2, canvas.height / 2);
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return {
      x: (touch.clientX - rect.left) * (canvas.width / rect.width),
      y: (touch.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const scratch = (e) => {
    e.preventDefault();
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pos = getPos(e, canvas);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    if (lastPos.current) {
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
    } else {
      ctx.moveTo(pos.x, pos.y);
    }
    ctx.lineTo(pos.x, pos.y);
    ctx.lineWidth = 44;
    ctx.lineCap = 'round';
    ctx.stroke();
    lastPos.current = pos;

    // Check reveal percentage
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] < 128) transparent++;
    }
    const pct = Math.round((transparent / totalPixels.current) * 100);
    setScratchPct(pct);
    if (pct > 60 && !scratchRevealed) setScratchRevealed(true);
  };

  const startScratch = (e) => {
    isDrawing.current = true;
    lastPos.current = null;
    scratch(e);
  };

  const stopScratch = () => {
    isDrawing.current = false;
    lastPos.current = null;
  };

  return (
    <div className={`day-screen ${visible ? 'visible' : ''}`}>
      {/* Theme Toggle */}
      <div className="theme-toggle-bar">
        <button className="theme-btn active" disabled>☀ Gündüz</button>
        <button className="theme-btn" onClick={onDark}>☽ Gecə</button>
      </div>

      {/* Hero lantern + names */}
      <section className="hero-section">
        <div className="hero-bg-fade" />
        <img src={lanternDay} alt="Lantern Day" className="hero-lantern" />
        <div className="hero-text">
          <p className="hero-pretitle">Toy Dəvətnaməsi</p>
          <h1 className="hero-names">
            <span className="hn-first">Ogtay</span>
            <span className="hn-amp">&amp;</span>
            <span className="hn-second">Nigar</span>
          </h1>
          <div className="gold-divider"><div className="diamond" /></div>
          <p className="hero-date">27 Oktyabr 2026, Çərşənbə axşamı</p>
        </div>
      </section>

      {/* Countdown */}
      <section className="section-pad">
        <Countdown dark={false} />
      </section>

      {/* Divider */}
      <div className="ornament-divider">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>

      {/* Scratch couple photo */}
      <section className="section-pad">
        <p className="section-label">Gəlin &amp; Bəy</p>
        <div className="scratch-wrap">
          <img src={couple} alt="Ogtay and Nigar" className="couple-photo" />
          <canvas
            ref={canvasRef}
            className={`scratch-canvas ${scratchRevealed ? 'revealed' : ''}`}
            onMouseDown={startScratch}
            onMouseMove={scratch}
            onMouseUp={stopScratch}
            onMouseLeave={stopScratch}
            onTouchStart={startScratch}
            onTouchMove={scratch}
            onTouchEnd={stopScratch}
          />
          {scratchRevealed && (
            <div className="scratch-done-badge">✦ Sevgi abidəsi ✦</div>
          )}
        </div>
      </section>

      {/* Divider */}
      <div className="ornament-divider">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>

      {/* Dress Code */}
      <section className="section-pad">
        <p className="section-label">Geyim Kodu</p>
        <div className="dresscode-wrap">
          <img src={dressCode} alt="Dress Code" className="dresscode-img" />
          <div className="dresscode-text">
            <div className="dc-swatch-row">
              <div className="dc-swatch" style={{ background: '#3d1f0d' }} />
              <div className="dc-swatch" style={{ background: '#6b3a1f' }} />
              <div className="dc-swatch" style={{ background: '#c49a6c' }} />
              <div className="dc-swatch" style={{ background: '#d4b896' }} />
            </div>
            <p className="dc-title">Autumn Brown Elegance</p>
            <p className="dc-desc">
              Xanımlar: Şokolad, kakao, konyak çalarlarında möhtəşəm libas<br />
              Cənablar: Bej-qəhvəyi kostyum, ağ köynək, tünd qəhvəyi qalstuk
            </p>
            <p className="dc-note">✦ Ağ rəng geyim qəbul edilmir ✦</p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="ornament-divider">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>

      {/* Table setup */}
      <section className="section-pad">
        <p className="section-label">Ziyafət Məclisi</p>
        <div className="table-img-wrap">
          <img src={tableSetup} alt="Table Setup" className="table-img" />
          <div className="table-caption">Autumn elegance — qızıl, mis &amp; kakao</div>
        </div>
      </section>

      {/* Divider */}
      <div className="ornament-divider">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>

      {/* Venue */}
      <VenueSection venueImg={venue} dark={false} />

      {/* Divider */}
      <div className="ornament-divider">
        <span>✦</span><span>✦</span><span>✦</span>
      </div>

      {/* RSVP */}
      <RSVPCard dark={false} tableImg={tableSetup} />

      {/* Footer */}
      <footer className="footer-day">
        <div className="gold-divider"><div className="diamond" /></div>
        <p className="footer-names">Ogtay &amp; Nigar</p>
        <p className="footer-date">27 · X · MMXXVI</p>
        <p className="footer-sub">Sizinlə bu xoşbəxt günü bölüşmək arzusundayıq</p>
      </footer>
    </div>
  );
}