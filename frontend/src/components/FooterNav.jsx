import React from 'react'
const columns = [
  {
    heading: 'Products',
    links: ['Credit Cards', 'Checking', 'Savings', 'Auto']
  },
  {
    heading: 'Learn',
    links: ['Credit Building', 'Interest 101', 'Security', 'Support']
  },
  {
    heading: 'Company',
    links: ['About', 'Careers', 'Investors', 'Newsroom']
  }
]

export default function FooterNav() {
  return (
    <div className="footer-nav">
      <div className="container footer-grid">
        {columns.map((c) => (
          <div key={c.heading} className="footer-col">
            <h4>{c.heading}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l}><a href="#">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
