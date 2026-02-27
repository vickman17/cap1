import React from 'react'
const tiles = [
  { title: 'Credit Cards', text: 'Find cards with rewards and benefits that fit you.' },
  { title: 'Checking', text: 'No hidden fees, online tools and early paycheck options.' },
  { title: 'Savings', text: 'High-yield savings to help your money grow.' },
  { title: 'Auto', text: 'Shop, finance and manage your car with confidence.' }
]

export default function ProductTiles() {
  return (
    <section className="tiles">
      <div className="container grid">
        {tiles.map((t) => (
          <div key={t.title} className="card">
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
