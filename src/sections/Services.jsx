import ServiceCard from "../components/ui/ServiceCard";
import services from "../data/services";

function Services() {
  return (
    <section id="services" 
    className="py-20 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-orange-500">Services</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            I provide end-to-end frontend solutions focused on performance,
            usability, and clean design.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;