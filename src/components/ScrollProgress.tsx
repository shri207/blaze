import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setScrollProgress((totalScroll / windowHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] bg-black/40 z-[100] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-[#5C0808] via-[#C41616] to-[#ff4444] transition-all duration-75 shadow-[0_0_10px_#C41616]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
};
