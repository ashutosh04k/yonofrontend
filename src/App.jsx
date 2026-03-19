import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Disclamer from './pages/Disclamer'
import AppDetail from './pages/AppDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/disclaimer" element={<Disclamer />} />
        <Route path="/:slug" element={<AppDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
