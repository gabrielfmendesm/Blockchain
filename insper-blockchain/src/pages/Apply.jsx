import './Apply.css';
import { motion as Motion } from "framer-motion";
import { useEffect, useState, useRef } from 'react';
import Logo from "../assets/logo.svg";
import {
  IoDocumentTextOutline,
  IoBriefcaseOutline,
  IoPeopleOutline,
  IoRocketOutline,
} from 'react-icons/io5';

const Apply = () => {
  const [startAnim, setStartAnim] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnim(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const phases = [
    {
      title: "Primeira Fase",
      description: "Preenchimento de um Forms com detalhes pessoais e perguntas de caráter opinativo.",
      icon: IoDocumentTextOutline,
      color: "#f68b23"
    },
    {
      title: "Segunda Fase",
      description: "Resolução de um case elaborado em parceria com o BTG e com a Mynt.",
      icon: IoBriefcaseOutline,
      color: "#ff9a3c"
    },
    {
      title: "Terceira Fase",
      description: "Entrevista individual para conhecer melhor o candidato com perguntas pessoais e possivelmente técnicas.",
      icon: IoPeopleOutline,
      color: "#f68b23"
    },
    {
      title: "Programa de Trainees",
      description: "Desempenho no Curso de Introdução à Blockchain e Projeto Interno Aplicado (nessa fase, os candidatos já ganham entre 5 e 10 horas complementares).",
      icon: IoRocketOutline,
      color: "#ff9a3c"
    }
  ];

  return (
    <div className="apply">
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb--1" />
        <div className="orb orb--2" />
        <div className="orb orb--3" />
        <div className="orb orb--4" />
        <div className="orb orb--5" />
      </div>

      {/* Blockchain Particles */}
      <div className="blockchain-particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              transform: `translateY(${scrollY * 0.5}px)`,
            }}
          />
        ))}
      </div>

      <section className="apply-hero" ref={heroRef}>
        <div className="apply-hero__container">
          <Motion.div
            className="apply-hero__text"
            initial={{ opacity: 0, y: 50 }}
            animate={startAnim ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              transform: `translateY(${scrollY * 0.3}px)`,
            }}
          >
            <h1 className="apply-hero__title">
              Nosso Processo Seletivo chegou!
            </h1>
            <p className="apply-hero__description">
              O maior experimento financeiro e sociológico do século XXI, o Bitcoin veio solucionar diversos problemas antes sem solução. A Blockchain Insper vai te dar base para entender o que está por trás da construção do protocolo e o que motivou Satoshi Nakamoto a desenvolvê-lo, entre muitas outras coisas que rondam essa tecnologia que está revolucionando a economia mundial. Além disso, temos parcerias com as maiores empresas do mercado para, além de ganhar conhecimento, saber como funcionam os projetos na prática.
            </p>
          </Motion.div>

          <Motion.div
            className="apply-hero__image"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={startAnim ? { opacity: 1, scale: 1 } : {}}
            transition={{
              opacity: { duration: 1, delay: 0.3 },
              scale: { duration: 1.2, delay: 0.1, ease: "easeOut" }
            }}
            style={{
              transform: `translateY(${scrollY * -0.2}px)`,
            }}
          >
            <div className="apply-hero__logo">
              <img src={Logo} alt="Insper Blockchain Logo" />
            </div>
          </Motion.div>
        </div>

        {/* Animated Blockchain Links */}
        <div className="blockchain-links">
          <svg width="100%" height="200" viewBox="0 0 1200 200" className="links-svg">
            <defs>
              <linearGradient id="linkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f68b23" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#ff9a3c" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#f68b23" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path
              d="M0,100 Q300,50 600,100 T1200,100"
              stroke="url(#linkGradient)"
              strokeWidth="2"
              fill="none"
              className="animated-path"
              style={{
                transform: `translateY(${scrollY * 0.1}px)`,
              }}
            />
            <circle cx="200" cy="80" r="4" fill="#f68b23" className="link-node" />
            <circle cx="400" cy="120" r="4" fill="#ff9a3c" className="link-node" />
            <circle cx="600" cy="90" r="4" fill="#f68b23" className="link-node" />
            <circle cx="800" cy="110" r="4" fill="#ff9a3c" className="link-node" />
            <circle cx="1000" cy="95" r="4" fill="#f68b23" className="link-node" />
          </svg>
        </div>
      </section>

      <section className="apply-phases">
        <div className="apply-phases__container">
          <Motion.h2
            className="apply-phases__title"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              transform: `translateY(${scrollY * 0.1}px)`,
            }}
          >
            Etapas do Processo
          </Motion.h2>

          <div className="apply-phases__grid">
            {phases.map((phase, index) => (
              <Motion.div
                key={index}
                className="phase-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                style={{
                  transform: `translateY(${scrollY * 0.05}px)`,
                }}
              >
                <div className="phase-card__icon" style={{ backgroundColor: phase.color }}>
                  <phase.icon />
                </div>
                <h3 className="phase-card__title">{phase.title}</h3>
                <p className="phase-card__description">{phase.description}</p>
              </Motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="apply-cta">
        <div className="apply-cta__container">
          <Motion.div
            className="apply-cta__content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={{
              transform: `translateY(${scrollY * 0.08}px)`,
            }}
          >
            <h2 className="apply-cta__title">Pronto para começar sua jornada?</h2>
            <p className="apply-cta__description">
              Junte-se à primeira organização estudantil de blockchain da América Latina e seja parte da revolução tecnológica.
            </p>
            <Motion.button
              className="apply-cta__button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://forms.google.com/your-form-link', '_blank')}
            >
              Inscrever-se
            </Motion.button>
          </Motion.div>
        </div>
      </section>
    </div>
  );
};

export default Apply;
