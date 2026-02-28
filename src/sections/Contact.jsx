import { useState } from "react"; // 1. Import useState
import Particles from "../components/Particles/Particles";

function Contact() {
  // 2. Define state for form fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(""); // To show "Sending..." or "Success!"

  // 3. Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4. Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("https://portfolio-backend-production-0f84.up.railway.app/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" }); // Clear form
        setTimeout(() => {
        setStatus(""); 
      }, 5000); 
      } else {
        setStatus("Failed to send: " + result.error);
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("Server error. Is your backend running?");
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <Particles
          particleColors={["#ffffff", "#f97316"]}
          particleCount={5000}
          particleSpread={15}
          speed={0.08}
          particleBaseSize={80}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            Contact <span className="text-orange-500">Me</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Cultivating connections — reach out and connect with me.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Let’s Talk</h3>
            <p className="text-gray-400 leading-relaxed">
              Have a project in mind or just want to say hello? Fill out the form and I’ll get back to you.
            </p>
            <div className="space-y-3 text-gray-300">
              <p>📧 awane934@gmail.com</p>
              <p>📞 +92 318-5077130</p>
              <p>📍 Islamabad-i9/3, Pakistan</p>
            </div>
          </div>

          {/* 5. Added onSubmit and value/onChange to inputs */}
          <form 
            onSubmit={handleSubmit} 
            className="bg-gray-900/80 backdrop-blur-md border border-white/5 rounded-2xl p-8 space-y-6 relative z-10 shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                name="name" // Important: matches state key
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
              />
            </div>

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition-colors"
            />

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 resize-none transition-colors"
            />

            <button
  type="submit"
  disabled={status === "Sending..."} // 1. Prevents spamming the 'Send' button
  className={`w-full transition-all py-3 rounded-lg font-bold shadow-lg active:scale-95 flex items-center justify-center gap-2
    ${status === "Sending..." 
      ? "bg-gray-600 cursor-not-allowed opacity-70" 
      : "bg-orange-500 hover:bg-orange-600 shadow-orange-500/20"
    }`}
>
  {/* 2. Dynamic Text & Icon */}
  {status === "Sending..." ? (
    <>
      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending...
    </>
  ) : (
    "Send Message"
  )}
</button>

            
            {/* 6. Status Message Display */}
            {status && <p className="text-center text-sm text-gray-400 mt-2">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
