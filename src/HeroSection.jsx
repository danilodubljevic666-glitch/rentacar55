// ...existing code...
import React, { useEffect, useRef, useState } from 'react';
import heroImage from './imgs/pozadinaa.png';
import logo from "./imgs/logo.jpg";


function HeroSection() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 } // 30% mora biti vidljivo
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative w-full h-screen flex items-center justify-start"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Content */}
      <div
      
        ref={ref}
        className={`
          relative z-10 text-left pb-20 px-4 pb-10 sm:px-6 lg:px-8 max-w-2xl
          transition-all duration-1000 ease-out
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
        `}
      >
        <img src={logo} className=' w-80 h-80'/>
        <h1 className="text-6xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
          Vaš sigurni i pouzdani
          <span className="block text-yellow-400">partner na putu</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-6 md:mb-8">
          Iskusite vrhunsku udobnost i stil sa našim vozilima. Savršen izbor za sve prilike.
        </p>
        <div className="flex gap-4 flex-wrap">
          <button
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-yellow-300"
            aria-label="Pogledaj vozila"
          >
            <a href="#cars">Pogledaj vozila</a>
          </button>
          <button
            className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold py-2 sm:py-3 px-6 sm:px-8 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-yellow-300"
            aria-label="Kontaktiraj nas"
          >
            <a href="#contact">Kontaktiraj nas</a>
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
