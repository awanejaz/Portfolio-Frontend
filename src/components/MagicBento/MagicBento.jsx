import { useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';

const DEFAULT_GLOW_COLOR = '249, 115, 22'; // Orange

const createParticleElement = (x, y, color) => {
  const el = document.createElement('div');
  el.style.cssText = `
    position: absolute; width: 4px; height: 4px; border-radius: 50%;
    background: rgba(${color}, 1); box-shadow: 0 0 8px rgba(${color}, 0.8);
    pointer-events: none; z-index: 50; left: ${x}px; top: ${y}px;
  `;
  return el;
};

const MagicBento = ({ children, particleCount = 15, glowColor = DEFAULT_GLOW_COLOR }) => {
  const containerRef = useRef(null);
  const spotlightRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);

  const clearParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    particlesRef.current.forEach(p => {
      gsap.to(p, { opacity: 0, scale: 0, duration: 0.3, onComplete: () => p.remove() });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!containerRef.current || !isHoveredRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();

    for (let i = 0; i < particleCount; i++) {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !containerRef.current) return;
        const p = createParticleElement(Math.random() * width, Math.random() * height, glowColor);
        containerRef.current.appendChild(p);
        particlesRef.current.push(p);

        gsap.fromTo(p, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4 });
        gsap.to(p, {
          x: "+=" + (Math.random() - 0.5) * 60,
          y: "+=" + (Math.random() - 0.5) * 60,
          duration: 2 + Math.random() * 2,
          repeat: -1, yoyo: true, ease: "sine.inOut"
        });
      }, i * 100);
      timeoutsRef.current.push(timeoutId);
    }
  }, [particleCount, glowColor]);

  useEffect(() => {
    const el = containerRef.current;
    const spot = spotlightRef.current;
    if (!el || !spot) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // We update the gradient directly on the spotlight layer
      gsap.to(spot, {
        background: `radial-gradient(300px circle at ${x}px ${y}px, rgba(${glowColor}, 0.2), transparent 70%)`,
        duration: 0.2
      });
    };

    const onEnter = () => {
      isHoveredRef.current = true;
      gsap.to(spot, { opacity: 1, duration: 0.3 });
      animateParticles();
    };

    const onLeave = () => {
      isHoveredRef.current = false;
      gsap.to(spot, { opacity: 0, duration: 0.3 });
      clearParticles();
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
      clearParticles();
    };
  }, [animateParticles, clearParticles, glowColor]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        position: 'relative', 
        overflow: 'hidden', 
        borderRadius: '1rem', // Force 16px (Tailwind rounded-2xl)
        width: '100%',
        backgroundColor: 'transparent'
      }}
    >
      {/* 1. The Content Layer (Your ServiceCard) */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>

      {/* 2. The Spotlight Layer (Sits ON TOP of the card content but ignores clicks) */}
      <div 
        ref={spotlightRef}
        style={{
          position: 'absolute', 
          inset: 0, 
          opacity: 0, 
          pointerEvents: 'none', // Critical: allows clicking buttons underneath the glow
          zIndex: 10, // Sits on top of the content so it's always visible
          borderRadius: 'inherit'
        }}
      />
    </div>
  );
};

export default MagicBento;
