import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0b0f1a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
  src="/logo2.png"
  alt="Logo"
  className="h-20 w-auto cursor-pointer transition-transform transform hover:scale-125"
/>
        </div>

        {/* Nav Links */}
        <ul className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm mb-8">
  {["Home", "Services", "About me", "Portfolio", "Contact me"].map((item, i) => (
    <li
      key={i}
      className="relative group cursor-pointer hover:text-orange-500 transition"
    >
      {item}
      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
    </li>
  ))}
</ul>

        {/* Social Icons */}
        <div className="flex justify-center gap-4 mb-8">
  <a
    href="https://github.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500 transition"
  >
    <Github size={18} />
  </a>

  <a
    href="https://linkedin.com/in/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500 transition"
  >
    <Linkedin size={18} />
  </a>

  <a
    href="https://instagram.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500 transition"
  >
    <Instagram size={18} />
  </a>

  <a
    href="https://twitter.com/yourusername"
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500 transition"
  >
    <Twitter size={18} />
  </a>
</div>

        {/* Contact Info */}
        <div className="flex flex-col items-center gap-2 text-gray-400 text-sm mb-8">
          <p>📧 awane934@gmail.com</p>
          <p>📞 +92 318 5077130</p>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Bottom Text */}
        <p className="text-center text-gray-500 text-xs">
          Designed by AWAN Full Stack Developer
        </p>

      </div>
    </footer>
  );
};

export default Footer;