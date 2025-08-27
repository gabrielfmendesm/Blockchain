import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero__container">
          <h1 className="hero__title">
            Welcome to <span className="hero__highlight">Blockchain</span>
          </h1>
          <p className="hero__subtitle">
            Explore the future of decentralized technology with our innovative solutions
          </p>
          <div className="hero__actions">
            <button className="hero__btn hero__btn--primary">
              Get Started
            </button>
            <button className="hero__btn hero__btn--secondary">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section className="content">
        <div className="content__container">
          <h2>About Our Platform</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
            tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          
          <div className="features">
            <div className="feature">
              <h3>Secure</h3>
              <p>Built with industry-leading security practices</p>
            </div>
            <div className="feature">
              <h3>Fast</h3>
              <p>Lightning-fast transactions and processing</p>
            </div>
            <div className="feature">
              <h3>Reliable</h3>
              <p>99.9% uptime with robust infrastructure</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content">
        <div className="content__container">
          <h2>Our Services</h2>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
            dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non 
            proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
      </section>

      <section className="content">
        <div className="content__container">
          <h2>Get in Touch</h2>
          <p>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium 
            doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore 
            veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
