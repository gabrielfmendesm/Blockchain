import './Home.css';
import { motion as Motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import useTheme from '../hooks/useTheme'
import Logo from "../assets/logo.svg";
import LogoRed from "../assets/logo-red.svg";
import {
  IoRocketOutline,
  IoEye,
  IoCompass,
} from 'react-icons/io5';
import { IoBriefcaseOutline, IoTrendingUpOutline, IoCodeSlashOutline } from 'react-icons/io5';
import Insper from "../assets/partners/insper.jpeg";
import AboutImage from "../assets/about/insper.jpeg";
import MercadoBTC from "../assets/partners/mercado_bitcoin.jpeg";
import Ambev from "../assets/partners/ambev.jpeg";
import Itau from "../assets/partners/itau.jpeg";
import Dotz from "../assets/partners/dotz.jpeg";
import GCB from "../assets/partners/gcb_investimentos.jpeg";
import PeerBR from "../assets/partners/peer_br.jpeg";
import Coins from "../assets/partners/coins.jpeg";
import Ulrich from "../assets/partners/fernando_ulrich.jpeg";
import BlockchainBerkeley from "../assets/partners/blockchain_berkeley.jpeg";
import BeeTech from "../assets/partners/beetech.jpeg";
import BlockMaster from "../assets/partners/block_master.jpeg";
import ICOLab from "../assets/partners/icolab.jpeg";
import MarVentures from "../assets/partners/mar_ventures.jpeg";
import PortaldoBTC from "../assets/partners/portal_do_bitcoin.jpeg";

const Home = () => {
  const trackRef = useRef(null);
  const firstListRef = useRef(null);
  const aboutRef = useRef(null);
  const partnersRef = useRef(null);
  const areasRef = useRef(null);
  const areasGridRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isTyped, setIsTyped] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const hasAnimatedRef = useRef(hasAnimated);
  const [displayText, setDisplayText] = useState('Con');
  const [requestedTyping, setRequestedTyping] = useState(false);
  const [titleAnimated, setTitleAnimated] = useState(false);
  const [startAboutAnim, setStartAboutAnim] = useState(false);
  const [startPartnersAnim, setStartPartnersAnim] = useState(false);
  const [startAreasAnim, setStartAreasAnim] = useState(false);
  const titleRef = useRef(null);
  const theme = useTheme();
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [heroReady, setHeroReady] = useState(false);

  const scrollToAbout = () => {
  setStartAboutAnim(true);
  aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  setRequestedTyping(true);
    if (titleAnimated && !hasAnimated) {
      setHasAnimated(true);
      setIsTyping(true);
    }
  };

  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      const prev = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';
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
    const t = setTimeout(() => setHeroReady(true), 1000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!location || !location.hash) return;
    const id = location.hash.replace('#', '');
    const el = document.getElementById(id);
    if (el && typeof el.scrollIntoView === 'function') {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setHeroReady(true);
      });
    }
  }, [location]);

  useEffect(() => {
    hasAnimatedRef.current = hasAnimated;
  }, [hasAnimated]);

  useEffect(() => {
    const track = trackRef.current;
    const first = firstListRef.current;
    if (!track || !first) return;

    function updateShift() {
      const listWidth = Math.round(first.getBoundingClientRect().width);
      const next = first.nextElementSibling;
      let margin = 0;
      if (next) {
        const cs = getComputedStyle(next);
        margin = parseFloat(cs.marginLeft) || 0;
      }
      const shift = Math.round(listWidth + margin);
      track.style.setProperty('--shift', `${shift}px`);
    }

    updateShift();

    let resizeId = null;
    function handleResize() {
      clearTimeout(resizeId);
      resizeId = setTimeout(updateShift, 100);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeId);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const node = aboutRef.current;
    if (!node) return;

    let timerId = null;
  const titleDelay = 500;
  const titleDuration = 1000;
  const lead = 1000;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (heroReady && entry.isIntersecting) {
            setStartAboutAnim(true);
            setRequestedTyping(true);
            const startAfter = Math.max(titleDelay + titleDuration - lead, 0);
            timerId = setTimeout(() => {
              if (!hasAnimatedRef.current) {
                setHasAnimated(true);
                setIsTyping(true);
              }
            }, startAfter);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    obs.observe(node);
    return () => {
      obs.disconnect();
      if (timerId) clearTimeout(timerId);
    };
  }, [location.hash, heroReady, ready]);

  useEffect(() => {
    if (!ready) return;
    const node = partnersRef.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (heroReady && entry.isIntersecting) {
            setStartPartnersAnim(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -8%' }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [location.hash, heroReady, ready]);

  // no fallback trigger for partners; relies on IntersectionObserver only

  useEffect(() => {
    if (!ready) return;
    const node = areasRef.current;
    if (!node) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (heroReady && entry.isIntersecting && startAboutAnim) {
            const delay = 500;
            setTimeout(() => setStartAreasAnim(true), delay);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25, rootMargin: '0px 0px -8%' }
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, [startAboutAnim, heroReady, location.hash, ready]);

  // no fallback trigger for areas; relies on IntersectionObserver only

  const scrollToAreas = () => {
    areasGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    const onAnimEnd = () => {
      setTitleAnimated(true);
      if (requestedTyping && !hasAnimated) {
        setHasAnimated(true);
        setIsTyping(true);
      }
    };

    el.addEventListener('animationend', onAnimEnd);
    return () => el.removeEventListener('animationend', onAnimEnd);
  }, [requestedTyping, hasAnimated]);

  useEffect(() => {
    const full = 'Construindo o Futuro';
    if (!isTyping) return;

  const speed = 100;
  const prefixLength = 3;
    let indexRef = { current: prefixLength };
  setDisplayText(full.slice(0, prefixLength));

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
      if (indexRef.current >= full.length) {
        setIsTyping(false);
        setIsTyped(true);
        clearInterval(id);
      }
    }, speed);

    return () => clearInterval(id);
  }, [isTyping]);
  return (
    <div className="home">
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb--1" />
        <div className="orb orb--2" />
        <div className="orb orb--3" />
        <div className="orb orb--4" />
        <div className="orb orb--5" />
      </div>
      <section className="hero">
        <div className="hero__container">
          <div className="hero__text">
            <h1 className="hero__title">
              BLOCKCHAIN <br />
              <span className="hero__highlight">INSPER</span>
            </h1>

            <p className="hero__subtitle">
              Primeira Organização Estudantil de Blockchain da <span className="hero__highlight">América Latina</span>
            </p>

            <p className="hero__description">
              Fundada em setembro de 2017, a Blockchain Insper é a primeira organização estudantil da América Latina dedicada ao estudo de tecnologias blockchain. Nascida de uma iniciativa universitária, reúne estudantes de administração, economia, engenharias, direito e ciência da computação, dividida em três áreas de estudo: Business, Finance e Tecnologia.
            </p>

            <button className="hero__btn" onClick={scrollToAbout}>Saiba mais</button>
          </div>

          <div className="hero__image">
            <Motion.div
              className="hero__logo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                opacity: { duration: 1, delay: 0.5 },
                scale: { duration: 1.2, delay: 0.3, ease: "easeOut" }
              }}
            >
              <img src={theme === 'red' ? LogoRed : Logo} alt="Insper Blockchain Logo" />
            </Motion.div>
          </div>
        </div>
      </section>

  <section className={`partners ${startPartnersAnim && heroReady ? 'animate' : ''}`} ref={partnersRef}>
        <div className="partners__container">
          <h2 className="partners__title">Nossos Parceiros</h2>
          <div className="partners__marquee">
            <div className="partners__track" ref={trackRef}>
              <div className="partners__list" ref={firstListRef}>
                <a href="https://www.insper.edu.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Insper} alt="Insper" />
                  <span>Insper</span>
                </a>
                <a href="https://www.mercadobitcoin.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={MercadoBTC} alt="Mercado Bitcoin" />
                  <span>Mercado Bitcoin</span>
                </a>
                <a href="https://www.ambev.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Ambev} alt="Ambev" />
                  <span>Ambev</span>
                </a>
                <a href="https://www.itau.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Itau} alt="Itaú" />
                  <span>Itaú</span>
                </a>
                <a href="https://www.dotz.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Dotz} alt="Dotz" />
                  <span>Dotz</span>
                </a>
                <a href="https://gcbinvestimentos.com/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={GCB} alt="GCB Investimentos" />
                  <span>GCB Investimentos</span>
                </a>
                <a href="https://peerbr.com/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={PeerBR} alt="Peer BR" />
                  <span>Peer BR</span>
                </a>
                <a href="https://coins.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Coins} alt="Coins" />
                  <span>Coins</span>
                </a>
                <a href="https://www.linkedin.com/in/fernando-ulrich-aa805821/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Ulrich} alt="Fernando Ulrich" />
                  <span>Fernando Ulrich</span>
                </a>
                <a href="https://blockchain.berkeley.edu/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={BlockchainBerkeley} alt="Blockchain Berkeley" />
                  <span>Blockchain Berkeley</span>
                </a>
                <a href="https://beetech.global/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={BeeTech} alt="BeeTech" />
                  <span>BeeTech</span>
                </a>
                <a href="https://www.blockmaster.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={BlockMaster} alt="Block Master" />
                  <span>Block Master</span>
                </a>
                <a href="https://icolab.org.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={ICOLab} alt="iCoLab" />
                  <span>iCoLab</span>
                </a>
                <a href="https://www.mar.ventures/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={MarVentures} alt="Mar Ventures" />
                  <span>Mar Ventures</span>
                </a>
                <a href="https://portaldobitcoin.uol.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={PortaldoBTC} alt="Portal do Bitcoin" />
                  <span>Portal do Bitcoin</span>
                </a>
              </div>
              <div className="partners__list">
                <a href="https://www.insper.edu.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Insper} alt="Insper" />
                  <span>Insper</span>
                </a>
                <a href="https://www.mercadobitcoin.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={MercadoBTC} alt="Mercado Bitcoin" />
                  <span>Mercado Bitcoin</span>
                </a>
                <a href="https://www.ambev.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Ambev} alt="Ambev" />
                  <span>Ambev</span>
                </a>
                <a href="https://www.itau.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Itau} alt="Itaú" />
                  <span>Itaú</span>
                </a>
                <a href="https://www.dotz.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Dotz} alt="Dotz" />
                  <span>Dotz</span>
                </a>
                <a href="https://gcbinvestimentos.com/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={GCB} alt="GCB Investimentos" />
                  <span>GCB Investimentos</span>
                </a>
                <a href="https://peerbr.com/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={PeerBR} alt="Peer BR" />
                  <span>Peer BR</span>
                </a>
                <a href="https://coins.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Coins} alt="Coins" />
                  <span>Coins</span>
                </a>
                <a href="https://www.linkedin.com/in/fernando-ulrich-aa805821/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={Ulrich} alt="Fernando Ulrich" />
                  <span>Fernando Ulrich</span>
                </a>
                <a href="https://blockchain.berkeley.edu/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={BlockchainBerkeley} alt="Blockchain Berkeley" />
                  <span>Blockchain Berkeley</span>
                </a>
                <a href="https://beetech.global/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={BeeTech} alt="BeeTech" />
                  <span>BeeTech</span>
                </a>
                <a href="https://www.blockmaster.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={BlockMaster} alt="Block Master" />
                  <span>Block Master</span>
                </a>
                <a href="https://icolab.org.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={ICOLab} alt="iCoLab" />
                  <span>iCoLab</span>
                </a>
                <a href="https://www.mar.ventures/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={MarVentures} alt="Mar Ventures" />
                  <span>Mar Ventures</span>
                </a>
                <a href="https://portaldobitcoin.uol.com.br/" target="_blank" rel="noopener noreferrer" className="partner">
                  <img src={PortaldoBTC} alt="Portal do Bitcoin" />
                  <span>Portal do Bitcoin</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={`about ${startAboutAnim && heroReady ? 'animate' : ''}`} ref={aboutRef}>
        <div className="about__container">
          <div>
            <h2 className="about__title" ref={titleRef}>
              Reavaliando o Presente e<br />
              <span
                className={`typing-effect ${isTyping ? 'typing' : ''} ${isTyped ? 'typed' : ''}`}
                aria-live="polite"
              >
                {displayText}
              </span>
            </h2>
            <p className="about__description">
              Buscamos criar um time altamente engajado e preparado para enfrentar a nova onda de tecnologia no mercado de trabalho.
              Seguimos com o objetivo de estimular o estudo e a adoção dessa tecnologia no Brasil, criando conhecimento não apenas
              para o agora, como também para o futuro.
            </p>
          </div>

          <div className="about__content">
            <div className="about__text-section">
              <div className="about__mission">
                <div className="about__feature">
                  <div className="about__icon">
                    <IoRocketOutline />
                  </div>
                  <h3>Nossa Missão</h3>
                </div>
                <p>
                  Fomentar o desenvolvimento do ecossistema brasileiro em torno da tecnologia blockchain,
                  criando um futuro mais eficiente e transparente através da inovação tecnológica.
                </p>
              </div>

              <div className="about__vision">
                <div className="about__feature">
                  <div className="about__icon">
                    <IoEye />
                  </div>
                  <h3>Nossa Visão</h3>
                </div>
                <p>
                  Capacitar estudantes e profissionais com o melhor conteúdo em blockchain, conectando-os ao mercado
                  de trabalho e incluindo o Brasil nesse cenário global de inovação e transformação digital.
                </p>
              </div>

              <div className="about__values">
                <div className="about__feature">
                  <div className="about__icon">
                    <IoCompass />
                  </div>
                  <h3>Nossos Valores</h3>
                </div>
                <p>
                  Alto comprometimento, proatividade, inovação, trabalho em equipe, multidisciplinaridade,
                  excelência e eficiência. Valorizamos a diversidade de conhecimentos e a colaboração
                  entre diferentes áreas do conhecimento.
                </p>
              </div>
            </div>

            <div
              className="about__image-section"
            >
              <div className="about__image-placeholder">
                <img src={AboutImage} alt="Equipe Blockchain Insper" className="about__image-final" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="areas" className={`areas ${startAreasAnim && heroReady ? 'animate' : ''}`} ref={areasRef}>
        <div className="areas__container">
          <h2 className="areas__title">Conheça nossas áreas!</h2>
          <p className="areas__subtitle">Estamos estruturados em áreas de estudo e áreas administrativas</p>


          <div className="areas__grid" ref={areasGridRef}>
            <article className="area-card" style={{ ['--i']: 0 }}>
              <div className="area-card__icon"><IoBriefcaseOutline /></div>
              <h3 className="area-card__title">Business</h3>
              <p className="area-card__text">Estudo das aplicações da tecnologia blockchain, atuações nas diversas áreas e empresas e elaboração de possíveis real cases.</p>
              <div className="area-card__tags">
                <span className="area-tag">Casos reais</span>
                <span className="area-tag">Aplicações</span>
                <span className="area-tag">Empresas</span>
              </div>
            </article>
            <article className="area-card" style={{ ['--i']: 1 }}>
              <div className="area-card__icon"><IoTrendingUpOutline /></div>
              <h3 className="area-card__title">Finance</h3>
              <p className="area-card__text">Estudo do mercado de criptoativos, tecnologia blockchain no mercado financeiro e possíveis estratégias elaboradas.</p>
              <div className="area-card__tags">
                <span className="area-tag">Criptoativos</span>
                <span className="area-tag">Mercado</span>
                <span className="area-tag">Estratégias</span>
              </div>
            </article>
            <article className="area-card" style={{ ['--i']: 2 }}>
              <div className="area-card__icon"><IoCodeSlashOutline /></div>
              <h3 className="area-card__title">Tech</h3>
              <p className="area-card__text">Estudo da tecnologia blockchain na parte técnica, smart-contracts, dApps, softwares e criptografia.</p>
              <div className="area-card__tags">
                <span className="area-tag">Smart Contracts</span>
                <span className="area-tag">dApps</span>
                <span className="area-tag">Criptografia</span>
              </div>
            </article>
          </div>
        </div>
        { /* Orbs da seção Áreas removidos conforme solicitado */ }
      </section>
    </div>
  );
};

export default Home;
