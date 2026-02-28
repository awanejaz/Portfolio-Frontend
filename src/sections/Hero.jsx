import FloatingLines from '../components/FloatingLines';


function Hero() {
  return (
    <section
      id="home"
      /* Added 'relative' and 'overflow-hidden' to contain the light */
      className="min-h-screen pt-24 bg-[var(--bg-main)] flex items-center relative overflow-hidden"
    >
      {/* --- BACKGROUND ANIMATION LAYER --- */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
        <FloatingLines 
          // Customizing colors to match your var(--accent) orange
          linesGradient={["#f97316", "#fb923c", "#000000"]}
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={6}
          lineDistance={5}
          bendRadius={5}
          bendStrength={-0.4}
          interactive={true}
          parallax={true}
        />
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div>
          <p className="text-sm text-gray-400">Hi, I am</p>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 uppercase tracking-widest">
            𓂀 𝔸𝕎𝔸ℕ 𓂀
          </h1>
          <h2 className="text-3xl lg:text-4xl font-semibold text-[var(--accent)] mb-6">
            Full Stack Developer
          </h2>

          <p className="text-[var(--text-muted)] mb-8 max-w-md">
            I build modern, scalable web applications with clean UI
            and strong system architecture.
          </p>

          <div className="flex gap-4">
            <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[var(--accent)] text-black font-medium transition-all duration-300 hover:text-white hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-lg hover:shadow-[var(--accent)]/30 active:scale-95">
              Hire Me
            </a>
            <a href="/cv.pdf" download className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[var(--accent)] text-[var(--accent)] font-medium transition-all duration-300 hover:bg-[var(--accent)] hover:text-white hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-lg hover:shadow-[var(--accent)]/30 active:scale-95">
              Download CV
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center relative">
          <img
            src="/mann.png"
            alt="Hero"
            className="max-w-[270px] w-full object-contain drop-shadow-[0_0_25px_rgba(249,115,22,0.3)]"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
