import React from 'react'
import FaceSwap from './components/FaceSwap'

export default function App(){
  return (
    <div className="app-root">
      <header>
        <h1>DEMO EDUCATIVA: Suplantación de rostro (MVP)</h1>
        <p className="subtitle">Con consentimiento: vea en tiempo real cómo puede cambiarse un rostro. No se guarda información.</p>
      </header>

      <main>
        <FaceSwap />
      </main>

      <footer>
        <small>Watermark: DEMO — SINTÉTICO. Proyecto educativo.</small>
      </footer>
    </div>
  )
}
