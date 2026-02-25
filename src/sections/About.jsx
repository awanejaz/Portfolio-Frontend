function About() {
  return (
    <section 
    id="about"
    className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          
<div className="flex justify-center">
  <div className="relative">
    {/* Glow background */}
    <div className="absolute inset-0 rounded-2xl blur-2xl"></div>

    {/* Actual image */}
    <img
      src="/man22.png"
      alt="About me"
      className="relative w-72 h-auto rounded-2xl object-cover"
    />
  </div>
</div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-orange-500">Me</span>
            </h2>

            <p className="text-gray-400 mb-4 leading-relaxed">
              I am a passionate frontend developer focused on building modern,
              responsive, and user-friendly web applications. I enjoy turning
              complex problems into clean and intuitive interfaces.
            </p>

            <p className="text-gray-400 mb-6 leading-relaxed">
              Currently, I am sharpening my skills in React and modern frontend
              tooling while working on real-world projects and continuously
              learning best practices.
            </p>

            <button className="px-6 py-3 bg-orange-500 hover:bg-orange-600 transition rounded-lg font-medium">
              Download CV
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;