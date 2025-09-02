import './Library.css';
import './Contents.css';
import { motion as Motion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const researches = [
  {
    nome: 'Avalanche',
    tags: ['Research', '2022'],
    texto:
      'A Avalanche é uma plataforma pública e open-source que conta com uma blockchain layer 1 que suporta tanto smart contracts como redes personalizáveis.',
    link:
      'https://docs.google.com/document/d/1elHJm_2-mVJG-Kll-drSWQPqbuYEthND/edit?usp=sharing&ouid=116176718830297613713&rtpof=true&sd=true',
    image:
      'https://media.seudinheiro.com/uploads/2021/11/avalanche-avax-criptomoeda-logotipo.png',
  },
  {
    nome: 'Solana',
    tags: ['Research', '2022'],
    texto:
      'A criptomoeda Solana (Sol) foi lançada em março de 2020, com o objetivo de rivalizar com a Ethereum, focando em capacidade de escalabilidade e com o objetivo de oferecer soluções financeiras de forma descentralizada',
    link:
      'https://docs.google.com/document/d/1a6PEjAoEJylOxrx_TA6mwLMgsQtcKZqf/edit?usp=sharing&ouid=116176718830297613713&rtpof=true&sd=true',
    image:
      'https://www.infomoney.com.br/wp-content/uploads/2021/08/Solana-1024x683-1.png',
  },
  {
    nome: 'Polygon',
    tags: ['Research', '2022'],
    texto:
      'Criada em 2017, a MATIC é a moeda base do ecossistema Polygon, originalmente chamada de Rede Matic',
    link:
      'https://docs.google.com/document/d/1HLnSFJ03SrjskQYaBIFhF-9ZY-oADU6e/edit?usp=sharing&ouid=116176718830297613713&rtpof=true&sd=true',
    image:
      '/src/assets/researches/polygon.png',
  },
  {
    nome: 'Polkadot',
    tags: ['Research', '2022'],
    texto:
      'Criada em 2016 por Gavin Wood, co-fundador do Ethereum, a Polkadot é uma plataforma que surgiu com o objetivo principal de ser uma rede que conecta diferentes blockchains',
    link:
      'https://docs.google.com/document/d/1po8eeRmD1FlXz9PN1W7vF9M1Ckpn-uhO/edit?usp=sharing&ouid=116176718830297613713&rtpof=true&sd=true',
    image: 'https://mma.prnewswire.com/media/1712696/Polkadot_Logo.jpg?p=facebook',
  },
  {
    nome: 'Decentraland',
    tags: ['Research', '2022'],
    texto:
      'Decentraland é um software executado na rede Ethereum; projetado para incentivar uma rede global de usuários a operar um mundo virtual compartilhado',
    link:
      'https://docs.google.com/document/d/1PJY7SxIGAs4V8hOO6ks8vwT4mr15wLna/edit?usp=sharing&ouid=116176718830297613713&rtpof=true&sd=true',
    image:
      'https://www.criptofacil.com/wp-content/uploads/2022/03/metaverse-fashion-week-em-decentraland-comeca-hoje-com-token-mana-em-alta.jpg',
  },
  {
    nome: 'Uniswap',
    tags: ['Research', '2022'],
    texto:
      'Criado por Hayden Adams com alguns conselhos de Vitalik Buterin, o protocolo da Uniswap presente na blockchain da Ethereum possui duas funções: ela funciona como uma criptomoeda, o UNI, e também como uma DEX (Decentralized Exchange) que permite trocas entre tokens do tipo ERC-20',
    link:
      'https://docs.google.com/document/d/1p35Q9VP11IpgYawmLnRtp6XxlMM68u4q/edit?usp=sharing&ouid=116176718830297613713&rtpof=true&sd=true',
    image: 'https://uniswap.org/images/twitter-card.jpg',
  },
  {
    nome: 'Cardano',
    tags: ['Research', '2019'],
    texto:
      'Cardano é uma plataforma de criptomoedas e contratos inteligentes lançada em setembro de 2017, que se autodenomina como a "terceira geração" das criptomoedas...',
    link: 'https://drive.google.com/file/d/1bp_9Iik_oa23-CZMuMbjjAWWiBxlwhkj/view?usp=sharing',
    image:
      '/src/assets/researches/cardano.jpg',
  },
  {
    nome: 'Chainlink',
    tags: ['Research', '2019'],
    texto:
      'Chainlink é uma rede descentralizada com o objetivo de conectar informações de fora da rede com a blockchain interna, a partir de um sistema oracles...',
    link: 'https://drive.google.com/file/d/180Jjlbytnzzf6CuFurfjVZE8o7dvq-5C/view?usp=sharing',
    image:
      '/src/assets/researches/chainlink.png',
  },
  {
    nome: 'Monero',
    tags: ['Research', '2019'],
    texto:
      'Monero é um Fork da Bytecoin, a primeira criptomoeda privada, devido a algumas críticas feitas à moeda original, como a de que em seu início 80% de todas suas moedas já haviam sido mineradas. 7 desenvolvedores forkaram para monero (moeda em esperanto).',
    link: 'https://drive.google.com/file/d/1e3VWdperg6dzuhWvsTBBNQjl6WJhnLSj/view?usp=sharing',
    image: 'https://livecoins.com.br/wp-content/uploads/2018/03/monero-logo.png',
  },
  {
    nome: 'ZCash',
    tags: ['Research', '2019'],
    texto:
      'Zcash (ZEC) é uma criptomoeda descentralizada criada em 2016 pelo programador norte-americano Zooko Wilcox, e mantida pela instituição sem fins lucrativos chamada Fundação Zcash.',
    link: 'https://drive.google.com/file/d/1cFeVojTXAN10x64SInuLzBRBwmBDh7dh/view?usp=sharing',
    image: 'https://0xzx.com/wp-content/uploads/2020/07/zcash-transaction.jpg',
  },
  {
    nome: 'Litecoin',
    tags: ['Research', '2019'],
    texto:
      'O Litecoin foi criado por um ex-engenheiro da Google Charlie Lee, com o objetivo de aumentar a velocidade de transação e escalabilidade da moeda',
    link: 'https://drive.google.com/file/d/1lZ78r0MY6osoh6Mevr1BqGG6PL56wMBA/view?usp=sharing',
    image: 'https://moneyinvest.com.br/wp-content/uploads/2021/05/litcoin.jpeg',
  },
  {
    nome: 'NEO',
    tags: ['Research', '2019'],
    texto:
      'O projeto da NEO começou em fevereiro de 2014, quando o blockchain Antshares, foi criado sendo o primeiro desenvolvido na China.',
    link: 'https://drive.google.com/file/d/1PDIhivRzXI4Kb-QtDoQ9Hd14CZhP8mTN/view?usp=sharing',
    image:
      '/src/assets/researches/neo.png',
  },
  {
    nome: 'Tezos',
    tags: ['Research', '2019'],
    texto:
      'Tezos é uma criptomoeda baseada em blockchain. Também tem sua própria plataforma de contratos inteligentes (smart contracts) que permite a criação de aplicativos descentralizados (dApps), sendo uma de suas propostas, ser uma plataforma de Security Token Offering (STO). Desse modo, o XTZ é um utility token que permite o acesso a rede blockchain da Tezos.',
    link: 'https://drive.google.com/file/d/1gjvQy92JAsCwSYP8Tgpz28wo07h2mc-E/view?usp=sharing',
    image: '/src/assets/researches/tezos.png',
  },
  {
    nome: 'Dogecoin',
    tags: ['Research', '2019'],
    texto:
      'O Dogecoin (DOGE) é uma criptomoeda sem fins lucrativos fundada em dezembro de 2013 pelo australiano Jackson Palmer. O inusitado desta moeda é o fato de seu logotipo ser inspirado do meme "Doge", a foto de um cachorro da raça Shiba Inu que viralizou na época.',
    link: 'https://drive.google.com/file/d/1KtwSyO8rE-vqVOJVfqKC3o3Y1MIGNbEL/view?usp=sharing',
    image:
      'https://s2.glbimg.com/Yu_YuutgYfolZ-h9rW52gH45iuU=/696x390/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/L/F/tLAOX9QCm7171sqJZFCA/075-porzycki-dogecoin210622-npbea-b.jpg',
  },
  {
    nome: 'Ripple',
    tags: ['Research', '2019'],
    texto:
      'Fundado em 2012 por Chris Larsen e Jed McCaleb, o Ripple é tanto uma criptomoeda (XRP), como um protocolo de pagamento distribuído (RippleNet) que busca permitir que instituições financeiras mandem dinheiro de forma segura, instantânea e super barata para qualquer lugar.',
    link: 'https://drive.google.com/file/d/1aYR1DcfPprgULF_1U1XScJMrR0NUATL2/view?usp=sharing',
    image:
      'https://mms.businesswire.com/media/20190611005917/pt/726896/23/Ripple_Logo.jpg',
  },
  {
    nome: 'Binance Coin',
    tags: ['Research', '2019'],
    texto:
      'A Binance Coin (BNB) é uma altcoin criada por uma das maiores exchanges de criptoativos, a Binance.',
    link: 'https://drive.google.com/file/d/161w-K0lMqIqkxjG7SyFOu3Cf9gatY8Fw/view?usp=sharing',
    image:
      'https://public.bnbstatic.com/image/cms/blog/20210412/3f999b0c-de99-495d-b9bc-634eb7ef4c47.png',
  },
  {
    nome: 'Dash',
    tags: ['Research', '2019'],
    texto:
      'A Dash foi criada em 2014, com o intuito de solucionar alguns problemas do bitcoin, como a velocidade e privacidade das transações.',
    link: 'https://drive.google.com/file/d/1jJEvr_WnAMzcFYbtE0j5DMwMBCuoYY7f/view?usp=sharing',
    image: 'http://media.dash.org/wp-content/uploads/dash-digital-cash.png',
  },
  {
    nome: 'IOTA',
    tags: ['Research', '2019'],
    texto:
      'IOTA é uma das criptomoedas da chamada "terceira geração de blockchains", que mesmo não utilizando-se de uma blockchain em si, visa resolver os problemas de escalabilidade e rapidez de uma rede blockchain convencional, para assim dar chão para as novas tecnologias e novas demandas advindas da chamada "Internet Of Things".',
    link: 'https://drive.google.com/file/d/1IsJOcko-whb6qddaU3k4r4XDJjdb7bPS/view?usp=sharing',
    image: 'https://img.ibxk.com.br/2017/12/12/iota-12163208489279.png',
  },
];

const Library = () => {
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

  // Função para truncar texto por número de palavras
  const truncateText = (text, wordLimit = 15) => {
    if (!text || typeof text !== 'string') return '';
    
    const words = text.trim().split(/\s+/);
    
    if (words.length <= wordLimit) {
      return text;
    }
    
    return words.slice(0, wordLimit).join(' ') + '...';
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
    const full = 'Researches em Blockchain';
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
            if (heroReady && entry.isIntersecting && entry.intersectionRatio >= 0.2) {
              // Calcular qual linha o card pertence (3 cards por linha)
              const rowIndex = Math.floor(index / 3);
              const startIndex = rowIndex * 3;
              const endIndex = Math.min(startIndex + 3, researches.length);
              
              // Animar todos os cards da mesma linha simultaneamente
              setTimeout(() => {
                setAnimatedSections(prev => {
                  const newSet = new Set(prev);
                  for (let i = startIndex; i < endIndex; i++) {
                    newSet.add(i);
                  }
                  return newSet;
                });
              }, 100);
              
              // Desconectar observers da linha inteira
              for (let i = startIndex; i < endIndex; i++) {
                if (sectionRefs.current[i]) {
                  const rowObserver = observers[i];
                  if (rowObserver) rowObserver.disconnect();
                }
              }
            }
          });
        },
        { 
          threshold: 0.2, 
          root: null, 
          rootMargin: '0px 0px -20%' 
        }
      );
      
      if (ref) {
        requestAnimationFrame(() => observer.observe(ref));
      }
      
      return observer;
    });

    return () => {
      observers.forEach(obs => obs?.disconnect());
    };
  }, [ready, heroReady]);

  return (
    <div className="contents-wrapper">
      <div className="contents-orbs" aria-hidden="true">
        <div className="contents-orb contents-orb--1" />
        <div className="contents-orb contents-orb--2" />
        <div className="contents-orb contents-orb--3" />
        <div className="contents-orb contents-orb--4" />
      </div>
      <div className="contents library-page animate">
        <h1 className="contents__title">
          Nossa <span className="contents__highlight">Biblioteca</span>
        </h1>
        <p className="contents__subtitle">
          Conhecimento e inovação em blockchain{' '}
          <span className="typing-container">
            <span className="typing-text">{displayText}</span>
            <span
              className={`typing-cursor ${isTyping ? 'typing' : ''} ${isTyped ? 'typed' : ''} ${showCursor ? 'visible' : ''}`}
              aria-hidden="true"
            />
          </span>
        </p>

        <div className="library__container">
          <div className="library__grid">
            {researches.map((r, idx) => {
              const isAnimated = animatedSections.has(idx);
              const [tag1, tag2] = r.tags || [];
              
              return (
                <Motion.div
                  key={r.nome + idx}
                  ref={el => sectionRefs.current[idx] = el}
                  className="library-card"
                  initial={{ opacity: 0 }}
                  animate={isAnimated ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ 
                    duration: 1.2,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    type: "tween"
                  }}
                  onClick={() => window.open(r.link, '_blank', 'noopener,noreferrer')}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="library-card__image-wrapper">
                    <img src={r.image} alt={r.nome} className="library-card__image" loading="lazy" />
                    <div className="library-card__overlay" />
                  </div>
                  
                  <div className="library-card__content">
                    <div className="library-card__tags">
                      {tag1 && <span className="library__tag library__tag--primary">{tag1}</span>}
                      {tag2 && <span className="library__tag library__tag--muted">{tag2}</span>}
                    </div>
                    
                    <h3 className="library-card__title">{r.nome}</h3>
                    <p className="library-card__description">{truncateText(r.texto || '')}</p>
                    
                    <div className="library-card__link">
                      Ver Research →
                    </div>
                  </div>
                </Motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Library;
