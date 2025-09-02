import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import './Footer.css'
import Logo from '../assets/logo.svg'
import LogoRed from '../assets/logo-red.svg'
import useTheme from '../hooks/useTheme'
import { 
  IoMailOutline,
  IoLocationOutline,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoGithub,
  IoLogoDiscord
} from 'react-icons/io5'

export default function Footer() {
  const theme = useTheme()
  const year = new Date().getFullYear()

  function Particles() {
    const canvasRef = useRef(null)
    const rafRef = useRef(0)
    const particlesRef = useRef([])
    const reduceMotion = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false

    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const getAccentRGB = () => {
        const rs = getComputedStyle(document.documentElement)
        const rgb = rs.getPropertyValue('--accent-primary-rgb').trim() || '255,0,0'
        return rgb
      }

      const colorForTheme = () => {
        const rgb = getAccentRGB()
        const alpha = theme === 'red' ? 0.45 : 0.30
        return { rgb, alpha }
      }

      const resize = () => {
        const parent = canvas.parentElement
        if (!parent) return
        const rect = parent.getBoundingClientRect()
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        canvas.width = Math.max(1, Math.floor(rect.width * dpr))
        canvas.height = Math.max(1, Math.floor(rect.height * dpr))
        canvas.style.width = rect.width + 'px'
        canvas.style.height = rect.height + 'px'
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.scale(dpr, dpr)

        const area = rect.width * rect.height
        const density = 0.00028
        const count = Math.min(260, Math.max(90, Math.floor(area * density)))
        const now = performance.now()
        const particles = []
        for (let i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height,
            r: 1.2,
            s: 0.12 + Math.random() * 0.25,
            o: Math.random() * Math.PI * 2,
            t: now + Math.random() * 10000,
          })
        }
        particlesRef.current = particles
      }

      let running = true
      const draw = () => {
        const parent = canvas.parentElement
        if (!parent) return
        const rect = parent.getBoundingClientRect()
        const { rgb, alpha } = colorForTheme()
        const color = `rgba(${rgb}, ${alpha})`

        ctx.clearRect(0, 0, rect.width, rect.height)

        const now = performance.now()
        for (const p of particlesRef.current) {
          const sway = Math.sin((now + p.t) * 0.001 + p.o) * 0.35
          const drift = Math.cos((now + p.t) * 0.0007 + p.o) * 0.2
          const nx = p.x + sway
          const ny = p.y - p.s + drift

          p.x = nx
          p.y = ny < -4 ? rect.height + 4 : ny

          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.fill()
        }

        if (!reduceMotion && running) {
          rafRef.current = requestAnimationFrame(draw)
        }
      }

      resize()
      draw()

      const ro = new ResizeObserver(() => {
        resize()
        if (!reduceMotion) {
          cancelAnimationFrame(rafRef.current)
          rafRef.current = requestAnimationFrame(draw)
        } else {
          draw()
        }
      })
      if (canvas.parentElement) ro.observe(canvas.parentElement)

      const onThemeChange = () => {
        if (!reduceMotion) {
          cancelAnimationFrame(rafRef.current)
          rafRef.current = requestAnimationFrame(draw)
        } else {
          draw()
        }
      }
      window.addEventListener('themechange', onThemeChange)

      return () => {
        running = false
        cancelAnimationFrame(rafRef.current)
        ro.disconnect()
        window.removeEventListener('themechange', onThemeChange)
      }
    }, [theme])

    return (
      <div className="footer__particles" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
    )
  }

  return (
    <footer className="footer" role="contentinfo">
      <Particles />
      <div className="footer__accent" aria-hidden="true" />
      <div className="footer__container">
        <div className="footer__brand ft-animate">
          <div className="footer__brand-logo">
            <img src={theme === 'red' ? LogoRed : Logo} alt="Blockchain Insper" className="footer__logo" />
          </div>
          <div className="footer__brand-text">
            <strong className="gradient-text">Blockchain Insper</strong>
            <p className="footer__brand-desc">Feito pela Insper Coding</p>
            <ul className="footer__meta">
              <li><IoLocationOutline /> Rua Quatá, 300 - Vila Olímpia, São Paulo</li>
              <li><IoMailOutline /> blockchainsper@gmail.com</li>
            </ul>
            <div className="footer__social">
              <a href="https://instagram.com/blockchainsper" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-btn"><IoLogoInstagram /></a>
              <a href="https://linkedin.com/company/blockchain-insper" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-btn"><IoLogoLinkedin /></a>
              <a href="https://github.com/BlockchainInsper" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="social-btn"><IoLogoGithub /></a>
              <a href="https://discord.com/invite/jdK5yB48Mm" target="_blank" rel="noopener noreferrer" aria-label="Discord" className="social-btn"><IoLogoDiscord /></a>
            </div>
          </div>
        </div>

        <nav className="footer__links ft-animate" aria-label="Links rápidos">
          <span className="footer__group-title">Links Rápidos</span>
          <Link to="/" className="footer__link">Home</Link>
          <Link to="/#about" className="footer__link">Sobre Nós</Link>
          <Link to="/#areas" className="footer__link">Áreas</Link>
          <Link to="/projects" className="footer__link">Projetos</Link>
          <Link to="/contents" className="footer__link">Conteúdos</Link>
          <Link to="/contact" className="footer__link">Contato</Link>
        </nav>

        <div className="footer__contacts ft-animate">
          <span className="footer__group-title">Contato</span>
          <a className="footer__link" href="mailto:blockchainsper@gmail.com">blockchainsper@gmail.com</a>
          <a className="footer__link" href="https://linkedin.com/company/blockchain-insper" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="footer__link" href="https://instagram.com/blockchainsper" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="footer__link" href="https://github.com/BlockchainInsper" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="footer__link" href="https://discord.com/invite/jdK5yB48Mm" target="_blank" rel="noopener noreferrer">Discord</a>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© {year} Blockchain Insper. Todos os direitos reservados. Feito pela Insper Coding.</span>
      </div>
    </footer>
  )
}
