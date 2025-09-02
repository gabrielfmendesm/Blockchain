import './Projects.css';
import { motion as Motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import Ambev from "../assets/projects/ambev.jpeg";
import Precatorios from "../assets/projects/precatorios.jpeg";
import Gaugecash from "../assets/projects/gaugecash.jpeg";
import Fundo from "../assets/projects/fundo.jpeg";
import NFTs from "../assets/projects/nfts.jpeg";
import Mineracao from "../assets/projects/mineracao.jpeg";

const projetos = [
  {
    nome: "Business Case Ambev",
    descricao: "Foi avaliada a aplicação de blockchain na operação da Ambev para tornar o gerenciamento da sua cadeia logística mais eficiente e transparente, visando diminuir custos e ao mesmo tempo criar valor para o consumidor.",
    imagem: Ambev
  },
  {
    nome: "Tokenização de Precatórios",
    descricao: "Foi desenvolvida uma solução de tokenização de recebíveis judiciais no padrão ERC-20, junto ao Grupo GCB e à PeerBR.",
    imagem: Precatorios
  },
  {
    nome: "ICO Presale da GAUGECASH",
    descricao: "Durante este projeto foi desenvolvido, em parceria com uma grande empresa do mercado, um Initial Coin Offering para a GAUGECASH, o primeiro sistema monetário descentralizado. ",
    imagem: Gaugecash
  },
  {
    nome: "Fundo Simulado",
    descricao: "Como um norte para os estudos produzidos, o Fundo Simulado surgiu para testar e refinar a eficácia das análises desenvolvidas pelos membros, colocando na prática toda a pesquisa e bagagem teórica adquiridas.",
    imagem: Fundo
  },
  {
    nome: "Registro dos membros em NFTs",
    descricao: "Foi desenvolvido um sistema de registro a fim de guardar as informações de nossos membros de uma maneira segura e eterna. O sistema usa o IPFS e a rede Polygon, garantindo imutabilidade e segurança.",
    imagem: NFTs
  },
  {
    nome: "Valuation Mineração",
    descricao: "Em parceria com uma grande empresa do mercado, foi realizado um estudo completo que estipulou diversos fatores do setor de mineração de criptoativos. Esses números foram, então, analisados para averiguar um possível investimento.",
    imagem: Mineracao
  },
];

const Projects = () => {
  const [animatedSections, setAnimatedSections] = useState(new Set());
  const [isTyping, setIsTyping] = useState(false);
  const [isTyped, setIsTyped] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  const sectionRefs = useRef([]);

  const [ready, setReady] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [hasUserScrolled, setHasUserScrolled] = useState(false);
  const hasScrolledRef = useRef(false);
  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      const prev = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
      // restore on unmount
      return () => { window.history.scrollRestoration = prev; };
    }
  }, []);

  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && window.scrollTo) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
    requestAnimationFrame(() => setReady(true));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!hasScrolledRef.current) {
        hasScrolledRef.current = true;
        setHasUserScrolled(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const full = 'através de projetos reais';
    if (!isTyping) return;

    const speed = 100;
    let indexRef = { current: 0 };
    setDisplayText('');
    setIsTyped(false);
    setShowCursor(true);

    const id = setInterval(() => {
      const i = indexRef.current;
      const ch = full[i];
      if (typeof ch === 'undefined') {
        setDisplayText(full);
        setIsTyping(false);
        setIsTyped(true);
        clearInterval(id);
        return;
      }
      setDisplayText((prev) => prev + ch);
      indexRef.current = i + 1;
    }, speed);

    return () => clearInterval(id);
  }, [isTyping]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTyping(true);
      setHeroReady(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setShowCursor(false);
    const cursorTimer = setTimeout(() => {
      setShowCursor(true);
    }, 800);

    return () => clearTimeout(cursorTimer);
  }, []);

  useEffect(() => {
    const observers = sectionRefs.current.map((ref, index) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (heroReady && entry.isIntersecting && entry.intersectionRatio >= 0.35) {
              const delay = index === 0 ? 250 : 0;
              setTimeout(() => {
                setAnimatedSections(prev => new Set([...prev, index]));
              }, delay);
              observer.disconnect();
            }
          });
        },
        { threshold: [0, 0.35, 0.6], root: null, rootMargin: '0px 0px -20%' }
      );
      // Defer observe to next frame to avoid premature triggers during layout
      requestAnimationFrame(() => observer.observe(ref));
      return observer;
    });

    return () => {
      observers.forEach(obs => obs?.disconnect());
    };
  }, [ready, heroReady]);

  return (
    <div className="projects-wrapper">
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb--1" />
        <div className="orb orb--2" />
        <div className="orb orb--3" />
        <div className="orb orb--4" />
        <div className="orb orb--5" />
      </div>

      <div className="projects">
        <h1 className="projects-hero__title">
          Nossos <span className="projects-hero__highlight">Projetos</span>
        </h1>
        <p className="projects-hero__subtitle">
          Inovação e excelência em blockchain{' '}
          <span className="typing-container">
            <span className="typing-text">{displayText}</span>
            <span
              className={`typing-cursor ${isTyping ? 'typing' : ''} ${isTyped ? 'typed' : ''} ${showCursor ? 'visible' : ''}`}
              aria-hidden="true"
            />
          </span>
        </p>
        <div className="projects-hero__container">
          <section className="projects-list">
            {projetos.map((projeto, index) => {
              const isEven = index % 2 === 0;
              const isAnimated = animatedSections.has(index);

              return (
                <div
                  key={index}
                  ref={el => sectionRefs.current[index] = el}
                  className={`project-section ${isAnimated && heroReady ? 'animate' : ''} ${isEven ? 'even' : 'odd'}`}
                >
                  <div className="project-container">
                    <div className={`project-content ${isEven ? 'content-left' : 'content-right'}`}>
                      <Motion.div
                        className="project-text"
                        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                        animate={isAnimated ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      >
                        <h2 className="project-title">{projeto.nome}</h2>
                        <p className="project-description">{projeto.descricao}</p>
                      </Motion.div>
                      <Motion.div
                        className="project-image"
                        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                        animate={isAnimated ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.4 }}
                      >
                        <div className="project-image-wrapper">
                          <img src={projeto.imagem} alt={projeto.nome} className="project-image" />
                          <div className="project-image-overlay" />
                        </div>
                      </Motion.div>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Projects;
