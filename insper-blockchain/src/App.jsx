import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Events from './pages/Events'
import Apply from './pages/Apply'
import './App.css'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/events" element={<Events />} />
        <Route path="/apply" element={<Apply />} />
      </Routes>
    </Router>
  )
}

export default App
