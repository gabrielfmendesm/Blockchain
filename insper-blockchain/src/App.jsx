import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header'
import ThemeToggle from './components/ThemeToggle'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Contents from './pages/Contents'
import Projects from './pages/Projects'
import Login from './pages/Login'
import { AuthProvider } from './context/AuthContext'
import './App.css'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Header />
        <ThemeToggle />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contents" element={<Contents />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App
