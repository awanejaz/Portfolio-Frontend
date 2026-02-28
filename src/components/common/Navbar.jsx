import { useState, useEffect } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setIsVisible(false);
        setOpen(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    /* 1. Floating Container: Centered using left-1/2 and -translate-x-1/2 */
    <header 
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"
      }`}
    >
      {/* 2. The "Pill" Bar: Background blur and rounded-full */}
      <nav className="bg-gray-900/40 backdrop-blur-md border border-white/10 rounded-full px-6 py-2 flex items-center justify-between shadow-2xl shadow-black/50">
        
        {/* LEFT: Logo */}
        <div className="flex-1 flex justify-start">
          <a href="#home" className="transition-transform hover:scale-110">
            <img src="/logo.png" alt="Logo" className="h-8 md:h-10 w-auto object-contain" />
          </a>
        </div>

        {/* CENTER: Navigation (Desktop) */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((link) => (
            <li key={link.name} className="relative group">
              <a
                href={link.href}
                className="text-xs lg:text-sm font-medium text-gray-400 hover:text-white transition-colors tracking-wide"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* RIGHT: Hire Me & Mobile Toggle */}
        <div className="flex-1 flex justify-end items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:inline-flex px-5 py-2 rounded-full bg-orange-500 text-black text-xs font-bold uppercase tracking-wider hover:bg-orange-600 transition-all active:scale-95 shadow-lg shadow-orange-500/20 hover:text-gray-800"
          >
            Hire Me
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU: Floating dropdown */}
      {open && (
        <div className="absolute top-16 left-0 w-full md:hidden bg-gray-900/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl animate-in fade-in slide-in-from-top-4">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  onClick={() => setOpen(false)}
                  href={link.href}
                  className="block text-gray-300 hover:text-orange-500 text-lg font-medium transition"
                >
                  {link.name}
                </a>
              </li>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 block text-center py-3 rounded-xl bg-orange-500 text-black font-bold uppercase"
            >
              Hire Me
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
