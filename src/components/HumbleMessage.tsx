import React, { useState, useEffect } from 'react';

export default function HumbleMessage() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Start fading out at 5.5 seconds
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 5500);

    // Completely unmount at 6 seconds
    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 6000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      className={`w-full bg-[#fdf3c7] text-[#8a6d3b] text-center py-2 text-sm font-medium tracking-wide shadow-sm transition-opacity duration-500 ${isFading ? 'opacity-0' : 'opacity-100'}`}
    >
      Spread love and kindness in your heart today.
    </div>
  );
}
