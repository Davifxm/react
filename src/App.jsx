import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import { useState } from "react"
import "./style.css"

// ===== NAVBAR =====
function Navbar() {
  return (
    <nav className="navbar">
      <span>🐾 PataFeliz</span>
      <div>
        <Link to="/">Home</Link>
        <Link to="/produtos">Produtos</Link>
        <Link to="/servicos">Serviços</Link>
        <Link to="/sobre">Sobre</Link>
      </div>
    </nav>
  )
}

// ===== HOME =====
function Home() {
  return (
    <div className="pagina">
      <h1>🐾 Bem-vindo à PataFeliz!</h1>
      <p>Tudo que seu pet precisa, em um só lugar.</p>

      <div className="cards">
        <div className="card">
          <span className="icone">🛁</span>
          <h3>Banho & Tosa</h3>
          <p>Profissionais especializados</p>
        </div>
        <div className="card">
          <span className="icone">🛒</span>
          <h3>Loja Completa</h3>
          <p>Ração, brinquedos e mais</p>
        </div>
        <div className="card">
          <span className="icone">🩺</span>
          <h3>Veterinário</h3>
          <p>Consultas e vacinas</p>
        </div>
      </div>
    </div>
  )
}

// ===== PRODUTOS =====
function Produtos() {
  const [msg, setMsg] = useState("")

  function adicionar(nome) {
    setMsg("✅ " + nome + " adicionado!")
    setTimeout(() => setMsg(""), 2000)
  }

  return (
    <div className="pagina">
      <h2>Nossos Produtos</h2>
      {msg && <p className="verde">{msg}</p>}

      <div className="cards">
        <div className="card">
          <span className="icone">🦴</span>
          <h4>Ração Premium 15kg</h4>
          <p className="preco">R$ 189,90</p>
          <button onClick={() => adicionar("Ração Premium")}>Adicionar</button>
        </div>
        <div className="card">
          <span className="icone">🐱</span>
          <h4>Ração Gatos 3kg</h4>
          <p className="preco">R$ 64,90</p>
          <button onClick={() => adicionar("Ração Gatos")}>Adicionar</button>
        </div>
        <div className="card">
          <span className="icone">🎾</span>
          <h4>Kit Brinquedos</h4>
          <p className="preco">R$ 39,90</p>
          <button onClick={() => adicionar("Kit Brinquedos")}>Adicionar</button>
        </div>
        <div className="card">
          <span className="icone">🛁</span>
          <h4>Shampoo 500ml</h4>
          <p className="preco">R$ 29,90</p>
          <button onClick={() => adicionar("Shampoo")}>Adicionar</button>
        </div>
      </div>
    </div>
  )
}

// ===== SERVIÇOS =====
function Servicos() {
  return (
    <div className="pagina">
      <h2>Nossos Serviços</h2>

      <div className="cards">
        <div className="card">
          <span className="icone">✂️</span>
          <h4>Banho & Tosa</h4>
          <p className="preco">A partir de R$ 50,00</p>
        </div>
        <div className="card">
          <span className="icone">🩺</span>
          <h4>Consulta Vet.</h4>
          <p className="preco">R$ 120,00</p>
        </div>
        <div className="card">
          <span className="icone">💉</span>
          <h4>Vacinação</h4>
          <p className="preco">A partir de R$ 80,00</p>
        </div>
        <div className="card">
          <span className="icone">🏨</span>
          <h4>Hotel Pet</h4>
          <p className="preco">R$ 80,00 / dia</p>
        </div>
      </div>
    </div>
  )
}

// ===== SOBRE =====
function Sobre() {
  return (
    <div className="pagina">
      <h2>Sobre a PataFeliz</h2>
      <p>Fundada em 2025, a PataFeliz nasceu do amor pelos animais.</p>
      <p>Veterinários e tosadores apaixonados pelo que fazem.</p>

      <div className="stats">
        <div className="stat">
          <h3>2500+</h3>
          <p>Clientes</p>
        </div>
        <div className="stat">
          <h3>9</h3>
          <p>Anos</p>
        </div>
        <div className="stat">
          <h3>4.9★</h3>
          <p>Avaliação</p>
        </div>
      </div>
    </div>
  )
}

// ===== APP =====
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />}     />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/servicos" element={<Servicos />} />
        <Route path="/sobre"    element={<Sobre />}    />
      </Routes>
    </BrowserRouter>
  )
}

export default App