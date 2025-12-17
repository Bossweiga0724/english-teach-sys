import React, { useEffect, useRef, useState } from 'react';

interface MascotProps {
  mood: 'neutral' | 'happy' | 'thinking';
  className?: string;
}

export const InteractiveMascot: React.FC<MascotProps> = ({ mood, className }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!svgRef.current) return;
      
      const rect = svgRef.current.getBoundingClientRect();
      const mascotCenterX = rect.left + rect.width / 2;
      const mascotCenterY = rect.top + rect.height / 2;

      // Calculate distance from center, clamped to a small range for the pupils
      const deltaX = (event.clientX - mascotCenterX) / 15;
      const deltaY = (event.clientY - mascotCenterY) / 15;

      const maxOffset = 6;
      
      setEyePosition({
        x: Math.max(Math.min(deltaX, maxOffset), -maxOffset),
        y: Math.max(Math.min(deltaY, maxOffset), -maxOffset)
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className={`relative w-32 h-32 ${className}`}>
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-xl transition-all duration-500 ease-in-out hover:scale-105"
      >
        {/* Body */}
        <circle cx="50" cy="50" r="45" fill="#4F46E5" className="transition-colors duration-300" />
        <circle cx="50" cy="50" r="40" fill="#6366F1" />

        {/* Belly */}
        <ellipse cx="50" cy="70" rx="25" ry="18" fill="#E0E7FF" opacity="0.8" />

        {/* Eyes Container */}
        <g transform="translate(0, -5)">
            {/* Left Eye */}
            <circle cx="35" cy="40" r="12" fill="white" />
            <circle 
                cx={35 + eyePosition.x} 
                cy={40 + eyePosition.y} 
                r={mood === 'happy' ? 4 : 5} 
                fill="#1E1B4B" 
                className="transition-all duration-75"
            />
            
            {/* Right Eye */}
            <circle cx="65" cy="40" r="12" fill="white" />
            <circle 
                cx={65 + eyePosition.x} 
                cy={40 + eyePosition.y} 
                r={mood === 'happy' ? 4 : 5} 
                fill="#1E1B4B" 
                 className="transition-all duration-75"
            />
        </g>

        {/* Mouth */}
        {mood === 'happy' && (
             <path d="M 35 60 Q 50 75 65 60" fill="transparent" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
        )}
        {mood === 'neutral' && (
             <path d="M 40 65 Q 50 65 60 65" fill="transparent" stroke="#1E1B4B" strokeWidth="3" strokeLinecap="round" />
        )}
        {mood === 'thinking' && (
             <circle cx="55" cy="65" r="3" fill="#1E1B4B" />
        )}

        {/* Animations */}
        {mood === 'thinking' && (
           <g className="animate-pulse">
             <circle cx="85" cy="20" r="3" fill="#FCD34D" />
             <circle cx="92" cy="12" r="2" fill="#FCD34D" />
           </g>
        )}
      </svg>
    </div>
  );
};