
function Hero() {
  return (
   <section className="hero" aria-labelledby="hero-title">
      <div className="hero-content">

        <p className="eyebrow">
          FORWARD DEPLOYED ENGINEER
        </p>

        <h1 id="hero-title">
  Engineering Intelligent Solutions.
</h1>

        <p className="description">
          I build AI-powered applications and
          intelligent systems that solve real-world
          business problems.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>

          <a
            href="https://github.com/aparna9608"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            GitHub ↗
          </a>
        </div>

        <div className="hero-footer">
          <span>8+ Years Engineering Experience</span>
          <span>Python · AI · FinTech · Automation</span>
        </div>

      </div>

      <div className="hero-glow"></div>
    </section>
  );
}

export default Hero;
