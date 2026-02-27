import React, { useState } from 'react'
import FdicBanner from './FdicBanner'
import { Link } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
        <FdicBanner/>
      <div className="container header-inner">
        <div className="brand" style={{width: 20}}>
            <img src='../cap.jpg' width={100}/>
        </div>
        <button className="hamburger" aria-label="Menu" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(v => !v)}>☰</button>
        <nav id="site-nav" className={`nav ${open ? 'open' : ''}`}>
          <a href="#">Products</a>
          <a href="#">Credit Cards</a>
          <a href="#">Banking</a>
          <a href="#">Support</a>
          <Link to="/login">Login</Link>
        </nav>
      </div>
    </header>
  )
}
