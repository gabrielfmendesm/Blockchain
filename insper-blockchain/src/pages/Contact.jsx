import { useEffect, useRef } from 'react';
import './Contact.css';

const Contact = () => {
  const blocksRef = useRef([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.scrollTo) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const blocks = blocksRef.current;
    const animationStates = new Map();
    const springConfig = {
      stiffness: 0.08,
      damping: 0.85,
      mass: 1
    };

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

    const updateTransform = (block, rotateX, rotateY) => {
      const safeRotateX = isNaN(rotateX) ? 0 : clamp(rotateX, -25, 25);
      const safeRotateY = isNaN(rotateY) ? 0 : clamp(rotateY, -25, 25);
      block.style.transform = `rotateX(${safeRotateX}deg) rotateY(${safeRotateY}deg)`;
    };

    const parseTransform = (transformString) => {
      if (!transformString) return { rotateX: 0, rotateY: 0 };

      const rotateXMatch = transformString.match(/rotateX\(([^)]+)deg\)/);
      const rotateYMatch = transformString.match(/rotateY\(([^)]+)deg\)/);

      return {
        rotateX: rotateXMatch ? parseFloat(rotateXMatch[1]) : 0,
        rotateY: rotateYMatch ? parseFloat(rotateYMatch[1]) : 0
      };
    };

    const animateBlock = (index) => {
      const state = animationStates.get(index);
      if (!state || !state.isAnimating) return;

      const block = blocks[index];
      if (!block) return;

      const current = parseTransform(block.style.transform);
      const deltaX = state.targetX - current.rotateX;
      const deltaY = state.targetY - current.rotateY;

      if (Math.abs(deltaX) < 0.01 && Math.abs(deltaY) < 0.01) {
        state.isAnimating = false;
        updateTransform(block, state.targetX, state.targetY);
        return;
      }
      const springForceX = deltaX * springConfig.stiffness;
      const springForceY = deltaY * springConfig.stiffness;

      state.velocityX = (state.velocityX || 0) + springForceX;
      state.velocityY = (state.velocityY || 0) + springForceY;

      state.velocityX *= springConfig.damping;
      state.velocityY *= springConfig.damping;

      const newRotateX = current.rotateX + state.velocityX;
      const newRotateY = current.rotateY + state.velocityY;

      updateTransform(block, newRotateX, newRotateY);

      requestAnimationFrame(() => animateBlock(index));
    };

    const updateTarget = (index, targetX, targetY) => {
      let state = animationStates.get(index);
      if (!state) {
        state = {
          targetX: 0,
          targetY: 0,
          velocityX: 0,
          velocityY: 0,
          isAnimating: false
        };
        animationStates.set(index, state);
      }

      state.targetX = targetX;
      state.targetY = targetY;

      if (!state.isAnimating) {
        state.isAnimating = true;
        animateBlock(index);
      }
    };

    const resetBlock = (index) => {
      updateTarget(index, 0, 0);
      const block = blocks[index];
      if (block) {
        block.classList.remove('interacting');
      }
    };

    const handleMouseMove = (e, index) => {
      const block = blocks[index];
      if (!block) return;

      const rect = block.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const deltaX = mouseX - centerX;
      const deltaY = mouseY - centerY;

      const distanceFromCenter = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      const maxDistance = Math.sqrt((rect.width / 2) ** 2 + (rect.height / 2) ** 2);
      const normalizedDistance = distanceFromCenter / maxDistance;

      if (normalizedDistance > 2.5) {
        resetBlock(index);
        return;
      }

      const maxRotation = 25;
      const baseRotateX = (deltaY / (rect.height / 2)) * -maxRotation;
      const baseRotateY = (deltaX / (rect.width / 2)) * maxRotation;

      let intensity = 1;
      if (normalizedDistance > 1.2) {
        intensity = Math.max(0, 1 - (normalizedDistance - 1.2) / 1.3);
      }

      const targetRotateX = baseRotateX * intensity;
      const targetRotateY = baseRotateY * intensity;

      updateTarget(index, targetRotateX, targetRotateY);
    };

    const handleMouseLeave = (index) => {
      resetBlock(index);
    };

    const handleMouseEnter = (index) => {
      if (!animationStates.has(index)) {
        animationStates.set(index, {
          targetX: 0,
          targetY: 0,
          velocityX: 0,
          velocityY: 0,
          isAnimating: false
        });
      }
      const block = blocks[index];
      if (block) {
        block.classList.add('interacting');
      }
    };

    blocks.forEach((block, index) => {
      if (block) {
        block.addEventListener('mousemove', (e) => handleMouseMove(e, index), { passive: true });
        block.addEventListener('mouseleave', () => handleMouseLeave(index), { passive: true });
        block.addEventListener('mouseenter', () => handleMouseEnter(index), { passive: true });
      }
    });

    return () => {
      animationStates.clear();
      blocks.forEach((block, index) => {
        if (block) {
          block.removeEventListener('mousemove', (e) => handleMouseMove(e, index));
          block.removeEventListener('mouseleave', () => handleMouseLeave(index));
          block.removeEventListener('mouseenter', () => handleMouseEnter(index));
        }
      });
    };
  }, []);

  const contacts = [
    {
      name: 'Discord',
      link: 'https://discord.com/invite/jdK5yB48Mm',
      icon: '💬',
      title: 'Conheça a comunidade',
      subtitle: 'Junte-se a nós',
      showArrow: true
    },
    {
      name: 'Email',
      link: 'mailto:blockchainsper@gmail.com',
      icon: '📧',
      title: 'Entre em contato',
      subtitle: 'Envie uma mensagem',
      showArrow: true
    },
    {
      name: 'LinkedIn',
      link: 'https://linkedin.com/company/blockchain-insper',
      icon: '🔗',
      title: 'Conecte-se profissionalmente',
      subtitle: 'Siga nossa página',
      showArrow: true
    },
    {
      name: 'Instagram',
      link: 'https://instagram.com/blockchainsper',
      icon: '📸',
      title: 'Acompanhe nosso conteúdo',
      subtitle: 'Veja nossas novidades',
      showArrow: true
    },
    {
      name: 'GitHub',
      link: 'https://github.com/BlockchainInsper',
      icon: '💻',
      title: 'Explore nossos projetos',
      subtitle: 'Contribua com o código',
      showArrow: true
    }
  ];

  return (
    <div className="contact-wrapper">
      <div className="contact-orbs" aria-hidden="true">
        <div className="contact-orb contact-orb--1" />
        <div className="contact-orb contact-orb--2" />
        <div className="contact-orb contact-orb--3" />
        <div className="contact-orb contact-orb--4" />
      </div>
      <div className="contact">
        <h1 className="contact__title">Entre em Contato</h1>
        <p className="contact__subtitle">Conecte-se conosco através das nossas redes sociais</p>
        <div className="contact__container">
          <div className="contact__grid">
            {contacts.map((contact, index) => (
              <a
                key={index}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__block"
                ref={(el) => (blocksRef.current[index] = el)}
                style={{ animationDelay: `${1.2 + (index * 0.3)}s` }}
              >
                <div className="contact__inner">
                  <div className="contact__icon">{contact.icon}</div>
                  <div className="contact__content">
                    <h3 className="contact__name">{contact.name}</h3>
                    <p className="contact__title-text">{contact.title}</p>
                    <div className="contact__cta">
                      <span className="contact__block-subtitle">{contact.subtitle}</span>
                      <span className="contact__arrow">↗</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
