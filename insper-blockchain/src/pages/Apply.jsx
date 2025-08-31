import './Apply.css';
import { motion as Motion } from "framer-motion";
import { useEffect, useState } from 'react';
import Logo from "../assets/logo.svg";
import {
  IoDocumentTextOutline,
  IoBriefcaseOutline,
  IoPeopleOutline,
  IoRocketOutline,
} from 'react-icons/io5';

const Apply = () => {
  const [startAnim, setStartAnim] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartAnim(true);
    }, 200);
    return () => clearTimeout(timer);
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

      <section className="apply-hero">
        <div className="apply-hero__container">
          <Motion.div
            className="apply-hero__text"
            initial={{ opacity: 0, y: 50 }}
            animate={startAnim ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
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
          >
            <div className="apply-hero__logo">
              <img src={Logo} alt="Insper Blockchain Logo" />
            </div>
          </Motion.div>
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
