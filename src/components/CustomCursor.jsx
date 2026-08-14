import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, [role="button"], canvas, input, select')) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Precision Micro-Crosshair Center Dot */}
      <div
        className="fixed w-1.5 h-1.5 rounded-full bg-cyan-glow transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />

      {/* Outer Technical Target Ring */}
      <div
        className={`fixed rounded-full border transition-all duration-150 ease-out -translate-x-1/2 -translate-y-1/2 ${
          isHovered
            ? 'w-10 h-10 border-cyan-glow bg-cyan-glow/10 scale-110 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
            : 'w-6 h-6 border-cyan-glow/40 bg-transparent'
        }`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />

      {/* Coordinate HUD Label */}
      <div
        className="fixed font-mono text-[9px] text-cyan-glow/60 whitespace-nowrap transition-transform duration-100 ease-out pointer-events-none"
        style={{ left: `${pos.x + 16}px`, top: `${pos.y + 16}px` }}
      >
        X:{String(Math.round(pos.x)).padStart(4, '0')} Y:{String(Math.round(pos.y)).padStart(4, '0')}
      </div>
    </div>
  );
}
