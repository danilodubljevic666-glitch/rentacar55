import React, { useEffect, useRef, useState } from 'react';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Osiguranje",
      description: "Sva vozila su potpuno osigurana za vašu sigurnost i mir",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "24/7 Dostupnost",
      description: "Rezervišite vozilo bilo kada, dostupni smo non-stop",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },

    {
      title: "Podrška kupcima",
      description: "Naš tim je uvijek spreman da vam pomogne",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }
  ];

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.intersectionRatio >= 0.3);
      },
      { threshold: [0, 0.3, 1] }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 bg-black/60">
      <div
        ref={ref}
        className={`container mx-auto px-4 transform transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6 pointer-events-none'
        }`}
      >
        {/* Heading Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Zašto izabrati <span className="text-yellow-400">Rent a car 55</span>?
          </h1>
          <p className="text-xl text-white max-w-3xl mx-auto leading-relaxed">
            Nudimo vrhunsku uslugu iznajmljivanja vozila sa fokusom na kvalitet, 
            sigurnost i zadovoljstvo korisnika
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray border border-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 text-center group hover:transform hover:-translate-y-2"
            >
              {/* Icon Container */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-600 text-yellow-200 rounded-2xl mb-6 group-hover:bg-yellow-600 group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-semibold text-yellow-500 mb-4">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-white leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;