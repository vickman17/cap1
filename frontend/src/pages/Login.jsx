import React from "react";
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'


export default function Login() {
  return (
    <>
      <Header />

    <main className="container" style={{padding: '32px 0'}}>
      <div style={{margin: 'auto', display: 'block', gridTemplateColumns: '1fr 1fr', gap: 16, width: '40%', height: '100%', paddingBottom: 320, border: '.2px solid grey', borderRadius: '4px', padding: 32}}>
        <div style={{textAlign: 'center', width: 220, margin: 'auto'}}>
          <img src="/cap.jpg" alt="Brand" style={{maxWidth: '100%', borderRadius: 12}} />
        </div>
          <div style={{margin: 'auto', marginBottom: 20, fontSize: 20, fontWeight: 400, textAlign: "center"}}>Sign in</div>
        <form style={{display: 'grid', gap: 12}}>
          <label className="labelBox">
            <div className="labelTag">Username</div>
            <div className="inputBox">
              <div style={{marginRight: 8}}>
                <img src="../public/user.png" alt="user" style={{width: 20, height: 20}} />
              </div>
              <input type="text" placeholder="Enter username" className="input"/>
            </div>
          </label>
          <label className="labelBox">
            <div className="labelTag">Password</div>
            <div className="inputBox">
              <div style={{marginRight: 8}}>
                <img src="../public/lock.png" alt="lock" style={{width: 20, height: 20}} />
              </div>
              <input type="password" placeholder="Enter password" className="input" />
              <div style={{marginLeft: 8}}>
                <img src="../public/view.png" alt="eye" style={{width: 20, height: 20}} />
              </div>
            </div>
          </label>
          <label style={{display:'flex', alignItems:'center', gap: 8, width: '80%', margin: 'auto'}}>
            <input type="checkbox" name="remember" style={{width:16, height:16}} />
            <span>Remember me</span>
          </label>
          <button className="btn primary" type="submit">Sign </button>
          <div className="bottomCont">Forgot Username or Password?</div>
          <div className="bottomCont">Setup Up Online Access</div>
        </form>
      </div>
    </main>
      <Footer />
</>
  )
}
