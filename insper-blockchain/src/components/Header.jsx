import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import Logo from '../assets/logo.svg';
import LogoRed from '../assets/logo-red.svg';
import { useAuth } from '../context/AuthContext';
import useTheme from '../hooks/useTheme'

const Header = () => {
  const [scrollY, setScrollY] = useState(0);
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [isRepositioning, setIsRepositioning] = useState(false);
  const [showCircularHeader, setShowCircularHeader] = useState(false);
  const headerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const easeInOutQuad = (t) => {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > prevScrollY;
      const isScrollingUp = currentScrollY < prevScrollY;

      setScrollY(currentScrollY);
      setPrevScrollY(currentScrollY);

      const shouldApplyEffect = isScrollingDown || (isScrollingUp && currentScrollY > 0);

      setIsRepositioning(shouldApplyEffect && currentScrollY > 0);
      setShowCircularHeader(shouldApplyEffect && currentScrollY > 0);

      requestAnimationFrame(updatePillBounds);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollY]);

  useEffect(() => {
    setScrollY(0);
    setPrevScrollY(0);
    setIsRepositioning(false);
    setShowCircularHeader(false);
  }, []);

  useEffect(() => {
    function updateHeaderOffset() {
      const el = headerRef.current;
      if (!el) return;
      const h = Math.round(el.getBoundingClientRect().height);
      document.documentElement.style.setProperty('--header-safe-offset', `${h}px`);
    }

    updateHeaderOffset();
    window.addEventListener('resize', updateHeaderOffset);
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        updateHeaderOffset();
        updatePillBounds();
      });
      if (headerRef.current) ro.observe(headerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateHeaderOffset);
      if (ro) ro.disconnect();
    };
  }, []);

  function updatePillBounds() {
    const headerEl = headerRef.current;
    const leftEl = leftRef.current;
    const rightEl = rightRef.current;
    if (!headerEl || !leftEl || !rightEl) return;
    const headerRect = headerEl.getBoundingClientRect();
    const leftRect = leftEl.getBoundingClientRect();
    const rightRect = rightEl.getBoundingClientRect();
    const margin = 12;
    const leftOffset = Math.max(8, Math.round(leftRect.left - headerRect.left) - margin);
    const rightOffset = Math.max(8, Math.round(headerRect.right - rightRect.right) - margin);
    headerEl.style.setProperty('--pill-left', `${leftOffset}px`);
    headerEl.style.setProperty('--pill-right', `${rightOffset}px`);
  }

  const repositionProgress = isRepositioning ? Math.min(scrollY / 80, 1) : 0;
  const headerProgress = isRepositioning ? Math.max(0, Math.min(scrollY / 150, 1)) : 0;

  const finalLogoOffset = 15;
  const finalSignInOffset = 16;

  const logoOffset = repositionProgress * finalLogoOffset;
  const signInOffset = repositionProgress * finalSignInOffset;
  const navOffset = repositionProgress > 0 ? (logoOffset - signInOffset) / 2 + (repositionProgress * -1.5) : 0;

  const textScale = repositionProgress > 0 ? 1 - (repositionProgress * 0.999) : 1;
  const textOpacity = repositionProgress > 0 ? 1 - repositionProgress : 1;

  const headerOpacity = showCircularHeader ? easeInOutQuad(headerProgress) * 0.12 : 0;
  const borderRadius = showCircularHeader ? 40 : 0;
  const headerBlur = showCircularHeader ? easeInOutQuad(headerProgress) * 15 : 0;

  const baseLeftOffset = 18;
  const avgOffset = (logoOffset + signInOffset) / 2;
  const dynamicLeftOffset = repositionProgress > 0 ? baseLeftOffset + (avgOffset * 0.7) : 18;
  const dynamicRightOffset = repositionProgress > 0 ? baseLeftOffset + (avgOffset * 0.7) : 18;

  const headerMargin = '0';
  const headerPadding = '0.75rem 2rem';
  const navGap = '1rem';
  const navPadding = '0.3rem 0.8rem';

  const textVisible = textScale > 0.01 && textOpacity > 0.05;

  const { isAdmin, token, username, logout } = useAuth();
  const theme = useTheme();

  return (
    <header
      ref={headerRef}
      className="header"
      style={{
        '--header-opacity': headerOpacity,
        '--border-radius': `${borderRadius}px`,
        '--header-blur': `${headerBlur}px`,
        '--logo-offset': `${logoOffset}rem`,
        '--text-scale': textScale,
        '--text-opacity': textOpacity,
        '--signin-offset': `${signInOffset}rem`,
        '--nav-gap': navGap,
        '--nav-padding': navPadding,
        '--nav-offset': `${navOffset}rem`,
        '--header-margin': headerMargin,
        '--header-padding': headerPadding,
        '--dynamic-left-offset': `${dynamicLeftOffset}rem`,
        '--dynamic-right-offset': `${dynamicRightOffset}rem`
      }}
    >
      <div className="header__container">
        <div ref={leftRef} className="header__left">
          <Link to="/" aria-label="Ir para a Home" className="header__logo">
            <img
              src={theme === 'red' ? LogoRed : Logo}
              alt="Blockchain Insper Logo"
              className="header__logo-img"
            />
          </Link>
          {textVisible && (
            <Link to="/" className="header__brand-text" aria-label="Ir para a Home">
              <span className="header__brand-main">Blockchain</span>
              <span className="header__brand-sub">Insper</span>
            </Link>
          )}
        </div>

        <nav className="header__nav">
          <a href="#about" className="header__nav-link">Sobre</a>
          <Link to="/projects" className="header__nav-link">Projetos</Link>
          <Link to="/contents" className="header__nav-link">Conteúdos</Link>
          <Link to="/library" className="header__nav-link">Biblioteca</Link>
        </nav>

        <div ref={rightRef} className="header__right">
          <Link to="/contact" className="header__signin-btn">
            Contato
          </Link>
          {(isAdmin || token) && (
            <button
              className="header__signin-btn"
              onClick={() => logout()}
              title={username ? `Sair (${username})` : 'Sair'}
              style={{ marginLeft: '0.5rem' }}
            >
              Sair
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
