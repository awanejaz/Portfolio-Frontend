import { Github, Linkedin, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0f1a] border-t border-white/10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-14">

        {/* 1. Logo Section - Large, Interactive, and Linked to Home */}
        <div className="flex justify-center mb-12">
          <a 
            href="#home" 
            className="transition-all duration-500 hover:scale-110 active:scale-95 group"
          >
            <img
              src="/logo.png"
              alt="Footer Logo"
              /* h-32 for a bold, high-end look with an orange glow on hover */
              className="h-32 w-auto cursor-pointer object-contain transition-all duration-500 group-hover:drop-shadow-[0_0_20px_rgba(249,115,22,0.4)]"
            />
          </a>
        </div>

        {/* 2. Navigation Links */}
        <ul className="flex flex-wrap justify-center gap-6 md:gap-10 text-gray-400 text-sm mb-10 font-medium">
          {["Home", "Services", "About me", "Portfolio", "Contact me"].map((item, i) => (
            <li
              key={i}
              className="relative group cursor-pointer hover:text-orange-500 transition-colors"
            >
              <a href={`#${item.toLowerCase().replace(/\s+/g, '')}`}>
                {item}
              </a>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* 3. Social Icons */}
        <div className="flex justify-center gap-5 mb-10">
          {[
            { icon: <Github size={18} />, href: "https://github.com" },
            { icon: <Linkedin size={18} />, href: "https://linkedin.com" },
            { icon: <Instagram size={18} />, href: "https://instagram.com" },
            { icon: <Twitter size={18} />, href: "https://twitter.com" }
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-orange-500 hover:border-orange-500 transition-all duration-300 hover:-translate-y-1"
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* 4. Contact Details */}
        <div className="flex flex-col items-center gap-3 text-gray-400 text-sm mb-10">
          <p className="flex items-center gap-2">
            <span>📧</span> awane934@gmail.com
          </p>
          <p className="flex items-center gap-2">
            <span>📞</span> +92 318 5077130
          </p>
        </div>

        {/* 5. Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* 6. Bottom Row - Responsive Split (Prevents Overflow) */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-[10px] uppercase tracking-[0.15em] gap-4">
          {/* Left Side */}
          <p className="whitespace-nowrap">
            © {currentYear} ALL RIGHTS RESERVED
          </p>
          
          {/* Right Side */}
          <p className="font-medium">
            DESIGNED BY <span className="text-orange-500 font-bold">AWAN</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
