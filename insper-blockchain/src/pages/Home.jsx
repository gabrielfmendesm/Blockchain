import './Home.css';
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from 'react';
import Logo from "../assets/logo.svg";
import Insper from "../assets/partners/insper.jpeg";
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
  const [isTyping, setIsTyping] = useState(false);
  const [isTyped, setIsTyped] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [displayText, setDisplayText] = useState('Con');
  const [requestedTyping, setRequestedTyping] = useState(false);
  const [titleAnimated, setTitleAnimated] = useState(false);
  const [startAboutAnim, setStartAboutAnim] = useState(false);
  const titleRef = useRef(null);

  const scrollToAbout = () => {
  setStartAboutAnim(true);
  aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  setRequestedTyping(true);
    if (titleAnimated && !hasAnimated) {
      setHasAnimated(true);
      setIsTyping(true);
    }
  };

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
    const node = aboutRef.current;
    if (!node) return;

    let timerId = null;
  const titleDelay = 500;
  const titleDuration = 1000;
  const lead = 1000;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartAboutAnim(true);
            setRequestedTyping(true);
            const startAfter = Math.max(titleDelay + titleDuration - lead, 0);
            timerId = setTimeout(() => {
              if (!hasAnimated) {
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
  }, []);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;

    const onAnimEnd = (e) => {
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
            <motion.div
              className="hero__logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              transition={{
                opacity: { duration: 1, delay: 0.5 },
                rotate: { repeat: Infinity, duration: 15, ease: "linear" }
              }}
            >
              <img src={Logo} alt="Insper Blockchain Logo" />
            </motion.div>
          </div>
        </div>
      </section>

  <section className="partners">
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

      <section id="about" className={`about ${startAboutAnim ? 'animate' : ''}`} ref={aboutRef}>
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
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="#f68b23"/>
                    </svg>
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
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 4.5C7 4.5 2.73 7.61 1 12C2.73 16.39 7 19.5 12 19.5C17 19.5 21.27 16.39 23 12C21.27 7.61 17 4.5 12 4.5ZM12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17ZM12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9Z" fill="#22c55e"/>
                    </svg>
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
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="#8b5cf6"/>
                      <path d="M12 6L12.87 9.26L16 10L12.87 10.74L12 14L11.13 10.74L8 10L11.13 9.26L12 6Z" fill="#8b5cf6"/>
                    </svg>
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
                <div className="about__image-content">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 5H20V19H4V5ZM2 5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V19C22 20.1046 21.1046 21 20 21H4C2.89543 21 2 20.1046 2 19V5Z" fill="#f68b23"/>
                    <circle cx="9" cy="9" r="2" fill="#f68b23"/>
                    <path d="M4 19L8 15L11 17L16 12L20 16V19H4Z" fill="#f68b23"/>
                  </svg>
                  <p>Imagem em breve</p>
                  <small>Espaço reservado para foto da equipe ou evento</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
