import './Home.css';
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Logo from "../assets/logo.svg";

const Home = () => {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__container">
          {/* Coluna da Esquerda - Texto */}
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

          {/* Coluna da Direita - Logo girando */}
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

      {/* Seção adicional para permitir scroll */}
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
