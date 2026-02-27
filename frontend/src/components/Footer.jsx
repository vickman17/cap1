import React from 'react'
export default function Footer() {
  return (
    <footer className="site-footer">
      <div >
        <p>© 2026 Capital one. All rights reserved.</p>
      </div>
      <div style={{display: 'flex'}}>
        <div>Privacy |</div>
        <div>&nbsp; AdChoice |</div>
        <div>&nbsp; Terms & Conditions</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center'}}>
        <div style={{marginRight: 4, fontWeight: 'bold'}}>FDIC</div>
        <img src='../house.svg' />
      </div>
    </footer>
  )
}
