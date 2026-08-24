import ServiceCard from "../cards/ServiceCard";

function ServiceGrid({ items }) {
  return (
     <section className="no-top-padding">
      <div className="container">
        <div className="grid">
          {items.map((item) => (
            <ServiceCard
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceGrid;
