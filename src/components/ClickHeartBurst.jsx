import React, { useState, useEffect, useCallback } from 'react';

export default function ClickHeartBurst() {
  const [effects, setEffects] = useState([]);

  const handlePointerDown = useCallback((e) => {
    // Avoid triggering when clicking inside form inputs/textareas to keep typing natural
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

    const x = e.clientX;
    const y = e.clientY;
    const id = Date.now() + Math.random();

    const heartIcons = ['💖', '💕', '✨', '💗', '🌸', '❤️', '💘', '💫', '🌷'];
    const particleCount = 7;

    const particles = Array.from({ length: particleCount }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.8;
      const distance = 40 + Math.random() * 65;
      const dx = `${Math.cos(angle) * distance}px`;
      const dy = `${Math.sin(angle) * distance}px`;
      const rot = `${(Math.random() - 0.5) * 60}deg`;
      const size = `${16 + Math.random() * 14}px`;
      const icon = heartIcons[Math.floor(Math.random() * heartIcons.length)];

      return {
        particleId: `${id}_${i}`,
        dx,
        dy,
        rot,
        size,
        icon,
      };
    });

    const newEffect = {
      id,
      x,
      y,
      particles,
    };

    setEffects((prev) => [...prev.slice(-15), newEffect]);

    // Automatically remove after animation completes
    setTimeout(() => {
      setEffects((prev) => prev.filter((eff) => eff.id !== id));
    }, 1200);
  }, []);

  useEffect(() => {
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [handlePointerDown]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: 0, height: 0, pointerEvents: 'none', zIndex: 999999 }}>
      {effects.map((eff) => (
        <React.Fragment key={eff.id}>
          {/* Glowing Click Ripple */}
          <div
            className="click-ripple-glow"
            style={{
              left: eff.x,
              top: eff.y,
            }}
          />

          {/* Bursting Glowing Hearts */}
          {eff.particles.map((p) => (
            <span
              key={p.particleId}
              className="click-heart-particle"
              style={{
                left: eff.x,
                top: eff.y,
                '--dx': p.dx,
                '--dy': p.dy,
                '--rot': p.rot,
                '--particle-size': p.size,
              }}
            >
              {p.icon}
            </span>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
}
