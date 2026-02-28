import DotGrid from "../components/DotGrid/DotGrid";
import Orb from "../components/Orb/Orb"; // Ensure you created this component

function About() {
  return (
    <section 
      id="about"
      className="py-24 bg-[#0a0a0a] text-white relative overflow-hidden"
    >
      {/* 1. BACKGROUND LAYER: Interactive Dots (Layer 0) */}
      <div className="absolute inset-0 z-0">
        <DotGrid 
          dotSize={3}          // Small, elegant dots
          gap={35}             // Balanced spacing
          baseColor="#1e293b"  // Slate gray
          activeColor="#f97316" // Changes to orange on mouse hover
          proximity={140}
          shockRadius={200}
          returnDuration={1.5}
        />
      </div>

      {/* 2. CONTENT LAYER (z-10 sits above dots) */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* IMAGE SIDE WITH ORB AURA */}
          <div className="flex justify-center order-2 lg:order-1 pointer-events-auto">
            <div className="relative group w-80 h-80 flex items-center justify-center">
              
              {/* Animated Orb (Behind Image) */}
              <div className="absolute inset-0 z-0 scale-150  translate-y-9 opacity-60">
                <Orb 
                  hue={18}                // Adjust hue for Orange glow
                  hoverIntensity={0.5} 
                  rotateOnHover={true}s
                  backgroundColor="#0a0a0a"
                />
              </div>
              
              {/* Profile Image */}
              <img
                src="/man22.png"
                alt="About me"
                className="relative z-10 w-72 md:w-80 h-auto rounded-3xl object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
            </div>
          </div>

          {/* TEXT SIDE */}
          <div className="order-1 lg:order-2 pointer-events-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              About <span className="text-orange-500">Me</span>
            </h2>

            <p className="text-gray-400 mb-6 text-lg leading-relaxed max-w-xl">
              I am a passionate frontend developer focused on building modern,
              responsive, and user-friendly web applications. I enjoy turning
              complex problems into clean and intuitive interfaces.
            </p>

            <p className="text-gray-400 mb-10 text-lg leading-relaxed max-w-xl">
              Currently, I am sharpening my skills in React and modern frontend
              tooling while working on real-world projects and continuously
              learning best practices.
            </p>

            <button className="px-8 py-4 bg-orange-500 hover:bg-orange-600 transition-all rounded-xl font-bold shadow-xl shadow-orange-500/20 active:scale-95 hover:text-gray-400">
              Download CV
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
