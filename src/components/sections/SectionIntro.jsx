function SectionIntro({ title, description }) {
  return (
    <section>
      <div className="container">
        <h2>{title}</h2>
        <p className="lead">{description}</p>
      </div>
    </section>
  );
}

export default SectionIntro;
