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


function App() {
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
            <button className="buton-navbar">Search</button>
            <button className="buton-navbar">Login</button>
            <button className="buton-navbar">Register</button>
          </div>
        </header>
        
        {/*fundal */}
        <div className="fundal-container">
          <img src={poza_testoasa_background} alt="poza_testoasa_background" className="poza_testoasa_background" />
          <img src={poza_telefon_background} alt="poza_telefon_background" className="poza_telefon_background" />
          <img src={poza_grup_background} alt="" className="poza_grup_background" />
          <img src={logo2} alt="logo2" className="logo2" />
          <span className="vlogs">VLOGS</span>
          <img src={poza_testoasa_background} alt="poza_testoasa_background2" className="poza_testoasa_background2" />
          <img src={poza_telefon2_background} alt="poza_telefon_background2" className="poza_telefon_background2" />
          <img src={poza_grup2_background} alt="poza_grup_background2" className="poza_grup_background2" />
        </div>

      {/* butoane social media*/}
      <div className="social-media">
        <button className="buton-instagram">
          <img src={instagram} alt="instagram" className="iconita-instagram" />
        </button>
        <button className="buton-facebook">
          <img src={facebook} alt="facebook" className="iconita-facebook" />
        </button>
        <button className="buton-youtube">
          <img src={youtube} alt="youtube" className="iconita-youtube"/>
        </button>
        <button className="buton-twich">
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