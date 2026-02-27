import React from 'react';


export default function Dashboard() {
  return (
    <section className="dashboard">
        <header className="dashboard-header">
          <img width={150} src='../cap1logobg.png' />
        </header>
        <div className='dashBox'  style={{background: 'rgba(59, 3, 59, 1)'}}>
            <div className='boxTag'>VENTURE... 0938</div>
            <div className='spanBox'>
                <span>$</span>
                <span className='balSpan'>12,345.67</span>
            </div>
            <div className='balDesc'>Current balance</div>
            <div style={{border: '.4px solid #ccc', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 'fit-content', fontSize: '13px', fontWeight: 300, padding: 4, marginTop: 15}}>
                <span style={{marginRight: 4}}>Unlock Virtual Card</span>
                <img width={20} src='../credit-card.png' />
            </div>
        </div>

        <div className='dashBox'>
            <div className='boxTag'>VENTURE... 0938</div>
            <div>
                <span>$</span>
                <span>12,345.67</span>
            </div>
            <div className='balDesc'>Current balance</div>
        </div>

        <div className='dashBox'>
            <div className='boxTag'>VENTURE... 0938</div>
            <div>
                <span>$</span>
                <span>12,345.67</span>
            </div>
            <div className='balDesc'>Current balance</div>
        </div>
    </section>
  )
}