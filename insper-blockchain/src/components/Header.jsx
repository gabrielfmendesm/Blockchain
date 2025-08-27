import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isRepositioning, setIsRepositioning] = useState(false);
  const [showCircularHeader, setShowCircularHeader] = useState(false);

  // Função de easing mais suave para efeito fade in gradual
  const easeInOutQuad = (t) => {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      
      // Elementos se reposicionam quando há scroll (qualquer scroll > 0)
      setIsRepositioning(currentScrollY > 0);
      
      // Header circular aparece desde o início do scroll
      setShowCircularHeader(currentScrollY > 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    // POSIÇÃO DOS ELEMENTOS: Começam a se mover desde o início do scroll
  const repositionProgress = Math.min(scrollY / 80, 1); // Movimento desde o começo
  
  // APARÊNCIA DO HEADER: Começa desde o início com transição mais suave
  const headerProgress = Math.max(0, Math.min(scrollY / 150, 1)); // Transição mais longa (150px)
  
  // Posições finais dos elementos (atingidas aos 80px e mantidas para sempre)
  const finalLogoOffset = 15; // Ajustado para espaçamento igual
  const finalSignInOffset = 16; // Ajustado para espaçamento igual
  
  // ELEMENTOS PARAM AOS 80px E NUNCA MAIS SE MOVEM
  const logoOffset = repositionProgress * finalLogoOffset;
  const signInOffset = repositionProgress * finalSignInOffset;
  
  // Navegação centralizada entre logo e sign-in para espaçamento igual
  const navOffset = (logoOffset - signInOffset) / 2 + (repositionProgress * -1); // Ajuste gradual durante movimento
  
  // Texto desaparece durante o reposicionamento (0-80px)
  const textScale = 1 - (repositionProgress * 0.999);
  const textOpacity = 1 - repositionProgress;
  
  // Header circular aparece independente da posição dos elementos (120px+)
  const headerOpacity = showCircularHeader ? easeInOutQuad(headerProgress) * 0.12 : 0;
  const borderRadius = showCircularHeader ? 40 : 0; // Sempre arredondado quando aparece
  const headerBlur = showCircularHeader ? easeInOutQuad(headerProgress) * 15 : 0;
  
  // DIMENSÕES DINÂMICAS DO HEADER: Bordas coladas aos elementos como uma bolha suave
  // Header nasce grande e diminui acompanhando o movimento dos elementos
  const baseLeftOffset = 18; // Aumentado para header menor
  const baseRightOffset = 18; // Aumentado para header menor
  
  // Para manter o header centralizado, usar o mesmo offset para ambos os lados
  const avgOffset = (logoOffset + signInOffset) / 2;
  const dynamicLeftOffset = baseLeftOffset + (avgOffset * 0.7);
  const dynamicRightOffset = baseLeftOffset + (avgOffset * 0.7);
  
  // LAYOUT DO HEADER: NUNCA muda - sempre mantém o mesmo layout
  // O header circular aparece SEM alterar posições
  const headerMargin = '0'; // SEMPRE o mesmo
  const headerPadding = '0.75rem 2rem'; // SEMPRE o mesmo
  
  // Navegação NUNCA muda layout - apenas aparência sutil
  const navGap = '1rem'; // Gap mínimo para ficar super compacto (era 1.2rem)
  const navPadding = '0.3rem 0.8rem'; // Padding mínimo para ficar super compacto
  // navBackground removido - fundo da navegação completamente removido
  
  const textVisible = textScale > 0.01 && textOpacity > 0.05;

  return (
    <header 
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
        /* --nav-background removido */
        '--header-margin': headerMargin,
        '--header-padding': headerPadding,
        '--dynamic-left-offset': `${dynamicLeftOffset}rem`,
        '--dynamic-right-offset': `${dynamicRightOffset}rem`
      }}
    >
      <div className="header__container">
        <div className="header__left">
          <div className="header__logo">
            {/* Logo dos assets */}
            <img 
              src="/src/assets/logo.svg" 
              alt="Blockchain Insper Logo" 
              className="header__logo-img"
            />
          </div>
          {textVisible && (
            <div 
              className="header__brand-text"
            >
              <span className="header__brand-main">Blockchain</span>
              <span className="header__brand-sub">Insper</span>
            </div>
          )}
        </div>

        <nav className="header__nav">
          <a href="#home" className="header__nav-link">Home</a>
          <a href="#about" className="header__nav-link">About</a>
          <a href="#services" className="header__nav-link">Services</a>
          <a href="#contact" className="header__nav-link">Contact</a>
        </nav>

        <div className="header__right">
          <button className="header__signin-btn">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
