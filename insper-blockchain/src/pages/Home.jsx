import './Home.css';
import { motion } from "framer-motion";
import { useEffect, useRef } from 'react';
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

            <button className="hero__btn">Saiba mais</button>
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

      <section id="about" className="about">
        <div className="about__container">
          <h2>About Us</h2>
          <p>Learn more about Blockchain Insper and our mission.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
