import ServiceCard from "../components/ui/ServiceCard";
import services from "../data/services";
import MagicBento from "../components/MagicBento/MagicBento"; 
// 1. Import the global background particles
import Particles from "../components/Particles/Particles"; 

function Services() {
  return (
    /* Added 'relative' and 'overflow-hidden' to contain the background */
    <section 
      id="services" 
      className="py-20 bg-gray-950 text-white relative overflow-hidden"
    >
      
      {/* 2. BACKGROUND LAYER: Global Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <Particles
          particleColors={["#ffffff", "#f97316"]} // White and your theme Orange
          particleCount={15000}
          particleSpread={12}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      {/* 3. CONTENT LAYER: Stays on top with z-10 */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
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
            /* MagicBento handles the individual card hover animations */
            <MagicBento
              key={service.id}
              glowColor="249, 115, 22" // Orange theme (249, 115, 22)
              particleCount={15}
            >
              <ServiceCard
                title={service.title}
                description={service.description}
              />
            </MagicBento>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
