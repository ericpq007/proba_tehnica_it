import { useState } from 'react'

import './App.css'
import logo from './assets/logo.png'
import poza_testoasa_background from './assets/poza_testoasa_background.png'
import poza_telefon_background from './assets/poza_telefon_background.png'
import poza_grup_background from './assets/poza_grup_background.png'
import logo2 from './assets/logo2.svg'
import poza_telefon2_background from './assets/poza_telefon2_background.png'
import poza_grup2_background from './assets/poza_grup2_background.png'
import instagram from './assets/instagram.png'
import facebook from './assets/facebook.png'
import youtube from './assets/youtube.png'
import twich from './assets/twich.png'
import lock from './assets/lock.png'
import mail from './assets/mail.png'
import person from './assets/person.png'
import phone from './assets/phone.png'

function App() {
  const[stare, setStare] =  useState('home');

  return (
    
    <div>
      {/* font pt text*/}
      <div className="pagina">
        <header className="navbar">
          
          {/* stanga navbar*/}
          <div className="stanga-navbar">
            <span className="text-vlog">Vlog</span>  
            <img src={logo} alt="Logo" className="logo" />
          </div>

          {/* dreapta navbar*/}
          <div className="dreapta-navbar">
            <button className={stare=='search' ? 'buton-navbar activ' : 'buton-navbar'} onClick={() => setStare('search')}>Search</button>
            <button className={stare=='login' ? 'buton-navbar activ' : 'buton-navbar'} onClick={() => setStare('login')}>Login</button>
            <button className={stare=='register' ? 'buton-navbar activ' : 'buton-navbar'} onClick={() => setStare('register')}>Register</button>
          </div>
        </header>

        {/* optiuni butoane */}
        {stare == 'search' && <div className='bara-search'>
        
        </div>}
        
        {stare == 'register' && (
          <>
            {/* pt a inchide functia daca apesi in background*/}
            <div className="background-click-close" onClick={() => setStare('home')}></div>

            <div className='option-register'>
            <h2 className='title-register'>Pregatit sa devii influencer IT?</h2>

            <div className="reg-input">
              <img src={person} alt="person" className="person-img"></img>
              <input type="text" placeholder="Full Name" className="input-register"></input>
            </div>
            <div className="reg-input">
              <img src={phone} alt="phone" className="phone-img"></img>
              <input type="text" placeholder="Telephone" className="input-register"></input>
            </div>
            <div className="reg-input">
              <img src={mail} alt="mail" className="mail-img"></img>
              <input type="email" placeholder="Email" className="input-register"></input>
            </div>
            <div className="reg-input">
              <img src={lock} alt="lock1" className="lock-img"></img>
              <input type="password" placeholder="Password" className="input-register"></input>
            </div>
            <div className="reg-input">
              <img src={lock} alt="lock1" className="lock-img"></img>
              <input type="password" placeholder="Confirm Password" className="input-register"></input>
            </div>

            <button className="reg-button">Sign up</button>

            </div>
          </>
        )}
        
        {stare == 'login' && (
          <>
            {/* pt a inchide functia daca apesi in background*/}
            <div className="background-click-close" onClick={() => setStare('home')}></div>

            <div className='option-login'>
            <h2 className='title-login'>Bine ai revenit 
              influencer IT!</h2>

            <div className="reg-input">
              <img src={mail} alt="mail" className="mail-img"></img>
              <input type="email" placeholder="Email" className="input-register"></input>
            </div>
            <div className="reg-input">
              <img src={lock} alt="lock1" className="lock-img"></img>
              <input type="password" placeholder="Password" className="input-register"></input>
            </div>  

            <button className="log-button">Log in</button>
            <button className="forgot-password-button">Forgot password</button>
            <div className="redirect-register">No account? Press here to 
              <button className="redirect-register-button" onClick={() => setStare('register')}>sign up</button>.</div>
            </div>
          </>
        )}
        
        {/*fundal */}
        <div className="fundal-container">
          <img src={poza_testoasa_background} alt="poza_testoasa_background" className="poza_testoasa_background" />
          <img src={poza_telefon_background} alt="poza_telefon_background" className="poza_telefon_background" />
          <img src={poza_grup_background} alt="poza_grup_background" className="poza_grup_background" />
          <img src={logo2} alt="logo2" className="logo2" />
          <span className="vlogs">VLOGS</span>
          <img src={poza_testoasa_background} alt="poza_testoasa_background2" className="poza_testoasa_background2" />
          <img src={poza_telefon2_background} alt="poza_telefon_background2" className="poza_telefon_background2" />
          <img src={poza_grup2_background} alt="poza_grup_background2" className="poza_grup_background2" />
        </div>

      {/* butoane social media*/}
      <div className="social-media">
        <button className="buton-instagram" onClick={() => window.open('https://www.instagram.com', '_blank')}>
          <img src={instagram} alt="instagram" className="iconita-instagram" />
        </button>
        <button className="buton-facebook" onClick={() => window.open('https://www.facebook.com', '_blank')}>
          <img src={facebook} alt="facebook" className="iconita-facebook" />
        </button>
        <button className="buton-youtube" onClick={() => window.open('https://www.youtube.com', '_blank')}>
          <img src={youtube} alt="youtube" className="iconita-youtube"/>
        </button>
        <button className="buton-twich" onClick={() => window.open('https://www.twitch.com', '_blank')}>
          <img src={twich} alt="twich" className="iconita-twich" />
        </button>
      </div>

      </div>
      <div className="bara-mijloc">
        <span className="text-bara">Bine ai venit la platforma de vloguri a departamentului de IT!</span>
      </div>

    </div>
  )
}

export default App