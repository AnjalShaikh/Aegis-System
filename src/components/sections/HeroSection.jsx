function HeroSection({ badge, title, subtitle, image }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          {badge && <span className="badge">{badge}</span>}
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {image && (
          <div className="hero-image-wrapper">
            <img src={image} alt="Cybersecurity operations" className="hero-image" />
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;