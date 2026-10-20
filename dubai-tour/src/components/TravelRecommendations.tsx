"use client";

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

interface Activity {
  id: string;
  image: string;
  category: string;
  title: string;
  duration: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  isCertified: boolean;
  likelyToSellOut: boolean;
}

const activities: Activity[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&q=80&w=800',
    category: 'ENTRY TICKET',
    title: 'Rome: Colosseum, Roman Forum, and Palatine Hill Ticket',
    duration: '2 - 3 hours',
    rating: 4.5,
    reviewCount: 15200,
    price: 32,
    originalPrice: 40,
    isCertified: true,
    likelyToSellOut: true,
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?auto=format&fit=crop&q=80&w=800',
    category: 'GUIDED TOUR',
    title: 'Rome: Vatican Museums, Sistine Chapel, and Basilica Tour',
    duration: '3 hours',
    rating: 4.8,
    reviewCount: 9800,
    price: 65,
    isCertified: true,
    likelyToSellOut: false,
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&q=80&w=800',
    category: 'ENTRY TICKET',
    title: 'Tivoli: Villa d\'Este and Hadrian\'s Villa Explorer Pass',
    duration: 'Valid for 1 day',
    rating: 4.6,
    reviewCount: 4300,
    price: 25,
    isCertified: false,
    likelyToSellOut: true,
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1531572753322-ad063cecc140?auto=format&fit=crop&q=80&w=800',
    category: 'DAY TRIP',
    title: 'From Rome: Pompeii and Amalfi Coast Day Trip',
    duration: '12 hours',
    rating: 4.7,
    reviewCount: 6100,
    price: 110,
    originalPrice: 130,
    isCertified: true,
    likelyToSellOut: false,
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&q=80&w=800',
    category: 'GUIDED TOUR',
    title: 'Rome: Pantheon Priority Tickets with Local Guide',
    duration: '1.5 hours',
    rating: 4.4,
    reviewCount: 3200,
    price: 45,
    isCertified: false,
    likelyToSellOut: false,
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1503152394-c571994fd383?auto=format&fit=crop&q=80&w=800',
    category: 'GUIDED TOUR',
    title: 'Rome: Trevi Fountain Guided Tour with Fast Track Access',
    duration: '45 mins',
    rating: 4.6,
    reviewCount: 1800,
    price: 20,
    isCertified: true,
    likelyToSellOut: true,
  }
];

const TravelRecommendations: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener('resize', checkScrollability);
    return () => window.removeEventListener('resize', checkScrollability);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // scroll by roughly one item width + gap
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="travel-recommendations" className="py-20 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 text-center md:text-left">Travel Recommendations</h2>
          
          {/* Navigation Buttons */}
          <div className="hidden md:flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className={`w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors ${!canScrollLeft ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button 
              onClick={() => scroll('right')}
              className={`w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors ${!canScrollRight ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!canScrollRight}
              aria-label="Scroll right"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-600">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Container Wrapper relative for buttons */}
        <div className="relative group">
          {/* Left Navigation Button - Absolute Positioned */}
          <button 
            onClick={() => scroll('left')}
            className={`absolute left-0 top-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:shadow-xl transition-all -translate-x-1/2 -translate-y-1/2 md:-translate-x-6 lg:-translate-x-6 ${!canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Right Navigation Button - Absolute Positioned */}
          <button 
            onClick={() => scroll('right')}
            className={`absolute right-0 top-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg border border-gray-100 flex items-center justify-center text-slate-700 hover:text-slate-900 hover:shadow-xl transition-all translate-x-1/2 -translate-y-1/2 md:translate-x-6 lg:translate-x-6 ${!canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          {/* Scrollable Container */}
          <div className="w-full overflow-hidden">
            <div 
              ref={scrollContainerRef}
              onScroll={checkScrollability}
              className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory hide-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {activities.map((activity) => (
                <Link 
                  href="/experience"
                  key={activity.id} 
                  className="flex flex-col group cursor-pointer hover:shadow-xl rounded-xl transition-shadow duration-300 p-2 flex-shrink-0 snap-start w-full md:w-[calc(50%_-_12px)] lg:w-[calc(25%_-_18px)] block"
                >
                  <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden">
                    <img 
                      src={activity.image} 
                      alt={activity.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Heart Button */}
                    <button 
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-sm z-10"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </button>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                      {activity.isCertified && (
                        <span className="bg-blue-900 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider shadow-sm self-start">
                          Certified by GetYourGuide
                        </span>
                      )}
                      {activity.likelyToSellOut && (
                        <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider shadow-sm self-start">
                          Likely to sell out
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col flex-grow px-1">
                    <span className="text-xs font-semibold text-slate-500 mb-1">{activity.category}</span>
                    <h3 className="text-slate-900 font-bold text-base leading-tight mb-2 line-clamp-2 h-[40px] group-hover:text-orange-500 transition-colors">
                      {activity.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">{activity.duration}</p>
                    
                    <div className="mt-auto flex flex-col gap-1">
                      <div className="flex items-center gap-1 mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-400">
                          <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm font-bold text-slate-900">{activity.rating}</span>
                        <span className="text-sm text-slate-500">({activity.reviewCount.toLocaleString()})</span>
                      </div>
                      
                      <div className="flex flex-col border-t border-gray-100 pt-3">
                        <span className="text-xs text-slate-500">From</span>
                        <div className="flex items-baseline gap-2">
                          {activity.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">${activity.originalPrice}</span>
                          )}
                          <span className="text-lg font-extrabold text-slate-900">${activity.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
};

export default TravelRecommendations;