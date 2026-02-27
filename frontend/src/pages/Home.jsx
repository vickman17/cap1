import React from 'react'
import Hero from '../components/Hero.jsx'
import FdicBanner from '../components/FdicBanner.jsx'
import ProductTiles from '../components/ProductTiles.jsx'
import PromoStrip from '../components/PromoStrip.jsx'
import FooterNav from '../components/FooterNav.jsx'
import ImageCard from '../components/ImageCard.jsx'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <section className="section split">
        <div className="col copy">
          <h2>Built for the way you live</h2>
          <p>From everyday banking to rewards and savings—explore options tailored to your goals.</p>
          <div className="actions">
            <a className="btn primary" href="#">See options</a>
            <a className="btn" href="#">Learn more</a>
          </div>
        </div>
        <div className="col">
          <div className="img-frame">
            <div className="img-placeholder" aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className="section cards-grid">
        <div className="container grid">
          <ImageCard title="Travel Rewards" text="Earn miles on every purchase and redeem with flexibility." />
          <ImageCard title="Cash Back" text="Simple cash back on the things you buy most." />
          <ImageCard title="Student Cards" text="Build credit responsibly with tools that help you learn." />
          <ImageCard title="Business" text="Manage spend and earn rewards on business expenses." />
        </div>
      </section>
      <ProductTiles />
      <PromoStrip />
      <FooterNav />
      <Footer />
    </main>
  )
}
