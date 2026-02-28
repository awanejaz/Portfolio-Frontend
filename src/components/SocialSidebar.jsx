import { useEffect, useState } from 'react';
import { Github, Linkedin, Instagram, Twitter, Mail } from 'lucide-react';

const SocialSidebar = () => {
  const [isVisible, setIsVisible] = useState(true);

  // 1. Logic to hide sidebar when scrolling past Hero section (~600px)
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socials = [
    { icon: <Github size={20} />, href: "https://github.com", label: "GitHub" },
    { icon: <Linkedin size={20} />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Instagram size={20} />, href: "https://instagram.com", label: "Instagram" },
    { icon: <Twitter size={20} />, href: "https://twitter.com", label: "Twitter" },
  ];

 return (
  <div 
    className={`fixed right-8 bottom-0 z-50 hidden lg:flex flex-col items-center transition-all duration-700 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
    }`}
  >
    {/* 1. Added mb-20 to push the icons higher up from the bottom edge */}
    <div className="flex flex-col gap-6 mb-20">
      {socials.map((social, index) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-orange-500 hover:-translate-y-1 transition-all duration-300"
        >
          {social.icon}
        </a>
      ))}
    </div>

    {/* 2. Increased line height (h-32 to h-48) to keep icons elevated on large screens */}
    <div className="w-[1px] h-32 xl:h-48 bg-orange-500/40 transition-all duration-500" />
  </div>
);

};

export default SocialSidebar;
