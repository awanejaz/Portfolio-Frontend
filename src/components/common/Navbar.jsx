import { useState } from "react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[var(--bg-main)]/80 backdrop-blur border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
  <img
    src="/logo.png"
    alt="Logo"
    className="h-10 w-auto object-contain cursor-pointer transition-transform transform hover:scale-110"
  />
</a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 text-sm">
  {links.map((link) => (
    <li key={link.name} className="relative group">
      <a
        href={link.href}
        className="text-[var(--text-muted)] hover:text-white transition"
      >
        {link.name}
        <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full"></span>
      </a>
    </li>
  ))}
</ul>

        {/* CTA */}
        <a
  href="#contact"
  className="
    hidden md:inline-flex items-center justify-center
    px-5 py-2 rounded-lg
    bg-[var(--accent)] text-black text-sm font-medium
    transition-all duration-300
    hover:-translate-y-0.9
    hover:scale-[1.07]
    hover:shadow-lg hover:shadow-[var(--accent)]/50
    active:scale-95 hover:text-gray-300
    
  "
>
  Hire Me
</a>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-xl"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[var(--bg-card)] border-t border-white/10">
          <ul className="flex flex-col p-6 gap-4">
            {links.map((link) => (
              <li key={link.name}>
                <a
  onClick={() => setOpen(false)}
  href={link.href}
  className="relative inline-block text-[var(--text-muted)] hover:text-white transition group"
>
  {link.name}
  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full"></span>
</a>
              </li>
            ))}
            <a
              href="#contact"
              className="mt-4 inline-block text-center px-5 py-2 rounded-lg bg-[var(--accent)] text-black font-medium"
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