import React from 'react'
import './VenueSection.css'

export default function VenueSection({ venueImg, dark }) {
  const d = dark ? 'dark' : ''
  return (
    <section className="venue-wrap">
      <p className={`sec-label ${d}`}>Mərasim Yeri</p>
      <div className="venue-img-wrap">
        <img src={venueImg} alt="Mirana Şadlıq Sarayı" className={`venue-img ${dark ? 'dark' : ''}`} />
        <div className="venue-fade" />
      </div>
      <div className={`venue-info ${d}`}>
        <p className={`venue-name ${d}`}>Mirana Şadlıq Sarayı</p>
        <p className={`venue-addr ${d}`}>✦ Bakı şəhəri, Nərimanov rayonu</p>
        <div className="venue-btns">
          <a href="https://maps.google.com/?q=Mirana+Sarayi+Baku" target="_blank" rel="noopener noreferrer"
            className={`vbtn primary ${d}`}>🗺 Google Maps</a>
          <a href="https://waze.com/ul?q=Mirana+Baku" target="_blank" rel="noopener noreferrer"
            className={`vbtn outline ${d}`}>🧭 Waze</a>
          <a href="https://bolt.eu/" target="_blank" rel="noopener noreferrer"
            className={`vbtn gold ${d}`}>⚡ Bolt</a>
          <a href="https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[formatted_address]=Mirana%20Baku" target="_blank" rel="noopener noreferrer"
            className={`vbtn outline ${d}`}>🚗 Uber</a>
        </div>
      </div>
    </section>
  )
}