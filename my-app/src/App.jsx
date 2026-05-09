import { useState } from 'react'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)

  return (
    <div className="page">

      <header className="header">
        <span className="logo">✦ studio</span>
        <nav>
          <a href="#">inicio</a>
          <a href="#">galería</a>
          <a href="#">contacto</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="tag">bienvenido</p>
          <h1>Diseño que<br /><em>inspira.</em></h1>
          <p className="subtitle">Una experiencia visual construida con React DOM.</p>
        </section>

        <section className="counter-section">
          <p className="counter-label">contador</p>
          <div className="counter-display">{String(contador).padStart(2, '0')}</div>
          <div className="counter-buttons">
            <button className="btn-outline" onClick={() => setContador(c => c - 1)}>— restar</button>
            <button className="btn-solid" onClick={() => setContador(c => c + 1)}>sumar +</button>
          </div>
          <button className="btn-reset" onClick={() => setContador(0)}>reiniciar</button>
        </section>

        <section className="gallery">
          <div className="gallery-item tall">
            <img src="https://picsum.photos/seed/mnt1/600/800" alt="Imagen 1" />
            <div className="overlay"><span>naturaleza</span></div>
          </div>
          <div className="gallery-col">
            <div className="gallery-item">
              <img src="https://picsum.photos/seed/mnt2/600/400" alt="Imagen 2" />
              <div className="overlay"><span>arquitectura</span></div>
            </div>
            <div className="gallery-item">
              <img src="https://picsum.photos/seed/mnt3/600/400" alt="Imagen 3" />
              <div className="overlay"><span>cultura</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 studio. hecho con React.</p>
      </footer>

    </div>
  )
}

export default App