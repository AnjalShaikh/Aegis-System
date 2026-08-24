import { useState, useEffect, useRef } from "react";

const INTERVAL = 5000;

function HeroSection({ slides = [], title, subtitle, image, badge }) {
  // Normalize: if no slides array provided but title/subtitle given, create a single slide
  const normalizedSlides =
    slides.length > 0
      ? slides
      : [{ title, subtitle, image, badge }];

  const [current, setCurrent] = useState(0);
  const [animClass, setAnimClass] = useState("");
  const directionRef = useRef(1);

  const goTo = (next) => {
    directionRef.current = next > current ? 1 : -1;
    setAnimClass("hero-slide-out");
    setTimeout(() => {
      setCurrent(next);
      setAnimClass("hero-slide-in");
      setTimeout(() => setAnimClass(""), 500);
    }, 400);
  };

  useEffect(() => {
    if (normalizedSlides.length <= 1) return;
    const timer = setInterval(() => {
      const next = (current + 1) % normalizedSlides.length;
      goTo(next);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [current, normalizedSlides.length]);

  const slide = normalizedSlides[current];
  if (!slide || (!slide.title && !slide.subtitle)) return null;

  const backgrounds = [
    "radial-gradient(circle at 12% 12%, rgba(61,142,255,0.42), transparent 45%), radial-gradient(circle at 88% 22%, rgba(14,165,166,0.35), transparent 44%), linear-gradient(125deg, #0b1f3a 0%, #173f75 56%, #0a6d89 100%)",
    "radial-gradient(circle at 20% 80%, rgba(91,33,182,0.45), transparent 45%), radial-gradient(circle at 80% 10%, rgba(14,165,166,0.35), transparent 44%), linear-gradient(125deg, #0f0b2e 0%, #2d1b69 56%, #0a6d89 100%)",
    "radial-gradient(circle at 85% 20%, rgba(220,38,38,0.3), transparent 45%), radial-gradient(circle at 10% 80%, rgba(31,111,235,0.4), transparent 44%), linear-gradient(125deg, #0b1f3a 0%, #1a3a5c 50%, #7c2d12 100%)",
  ];

  return (
    <section
      className="hero"
      style={{
        background: backgrounds[current % backgrounds.length],
        transition: "background 0.8s ease",
      }}
    >
      <div className={`container hero-inner ${animClass}`}
        style={{ "--slide-dir": directionRef.current }}>
        <div className="hero-text">
          {slide.badge && <span className="badge">{slide.badge}</span>}
          <h1>{slide.title}</h1>
          {slide.subtitle && <p>{slide.subtitle}</p>}
        </div>
        {slide.image && (
          <div className="hero-image-wrapper">
            <img
              src={slide.image}
              alt={slide.title}
              className="hero-image"
            />
          </div>
        )}
      </div>

      {normalizedSlides.length > 1 && (
        <div className="hero-dots">
          {normalizedSlides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default HeroSection;