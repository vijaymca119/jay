"use client";

import React, { useState, useRef, useEffect } from 'react';
import TravelSearchBar from './TravelSearchBar';
import TravelRecommendations from './TravelRecommendations';
import Footer from "@/src/components/Footer";

const DubaiLandingPage: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1582672060624-cdac16853243?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&q=80&w=800"
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      
      let nextIndex;
      if (direction === 'left') {
        nextIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
      } else {
        nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
      }
      
      setCurrentIndex(nextIndex);
      
      scrollContainerRef.current.scrollTo({ 
        left: nextIndex * clientWidth, 
        behavior: 'smooth' 
      });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      scroll('right');
    }, 5000);

    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]); 

  return (
    <div className="bg-white font-sans selection:bg-orange-200 pt-20">
      <section id="home" className="relative pt-12 pb-20 lg:pt-28 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase mb-6">Explore the Wonders</span>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-8">
                Discover the Magic of <span className="text-orange-500">Dubai</span>
              </h1>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">Experience luxury and adventure in the heart of the desert.</p>
              <div className="flex gap-4">
                <button className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 shadow-lg">Start Planning</button>
              </div>
            </div>
            
            {/* Scrollable Image Slideshow with Buttons */}
            <div className="mt-16 lg:mt-0 relative w-full transform lg:rotate-3 group">
              <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl bg-gray-100">
                <div 
                  ref={scrollContainerRef}
                  className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar" 
                  style={{ 
                    scrollbarWidth: 'none', 
                    msOverflowStyle: 'none' 
                  }}
                >
                  {images.map((src, index) => (
                    <div key={index} className="w-full flex-shrink-0 snap-center">
                      <img 
                        src={src} 
                        alt={`Dubai ${index + 1}`} 
                        className="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover pointer-events-none"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>

                {/* Left Navigation Button */}
                <button 
                  onClick={() => scroll('left')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-10"
                  aria-label="Previous image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>

                {/* Right Navigation Button */}
                <button 
                  onClick={() => scroll('right')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-10"
                  aria-label="Next image"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
                
                {/* Indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                  {images.map((_, index) => (
                    <div 
                      key={index} 
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentIndex ? 'bg-orange-500 w-4' : 'bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Fix for hiding webkit scrollbars without affecting other elements */}
              <style dangerouslySetInnerHTML={{__html: `
                .hide-scrollbar::-webkit-scrollbar {
                  display: none;
                }
              `}} />
            </div>

          </div>
        </div>
      </section>

      {/* Travel Search Bar overlay */}
      <div className="hidden md:block">
        <TravelSearchBar />
      </div>

      {/* Render the Destinations Component */}
      <TravelRecommendations />

        <Footer />
    </div>
  );
};

export default DubaiLandingPage;