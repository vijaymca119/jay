"use client";

import React, { useState, useRef } from 'react';
import { MapPin, Calendar, Search } from 'lucide-react';
import Link from 'next/link';

interface TravelSearchBarProps {
  variant?: 'hero' | 'header';
}

const TravelSearchBar: React.FC<TravelSearchBarProps> = ({ variant = 'hero' }) => {
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');
  
  // Refs to manually trigger the native date picker on click anywhere in the div
  const headerDateInputRef = useRef<HTMLInputElement>(null);
  const heroDateInputRef = useRef<HTMLInputElement>(null);

  const handleDateClick = (ref: React.RefObject<HTMLInputElement | null>) => {
    if (ref.current) {
      // In modern browsers, showPicker() opens the native date selector
      if ('showPicker' in HTMLInputElement.prototype) {
        ref.current.showPicker();
      } else {
        ref.current.focus();
      }
    }
  };

  if (variant === 'header') {
    return (
      <div className="hidden md:flex w-full max-w-2xl mx-auto font-sans">
        <div className="bg-white rounded-full shadow-sm border border-gray-200 flex flex-row items-stretch w-full hover:shadow-md transition-all duration-300">
          
          {/* Location Segment */}
          <div className="flex-1 flex items-center px-4 py-2 hover:bg-gray-50 transition-colors rounded-l-full cursor-pointer">
            <MapPin className="text-gray-400 w-4 h-4 mr-3 flex-shrink-0" />
            <div className="flex flex-col flex-1">
              <label htmlFor="header-location" className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5 cursor-pointer">
                Where are you going?
              </label>
              <input 
                id="header-location"
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations..." 
                className="w-full bg-transparent outline-none text-slate-900 text-sm font-bold placeholder:text-gray-300 placeholder:font-normal"
              />
            </div>
          </div>

          {/* Divider */}
          <div className="w-px bg-gray-200 my-2"></div>

          {/* Date Segment */}
          <div 
            className="flex-1 flex items-center px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => handleDateClick(headerDateInputRef)}
          >
            <Calendar className="text-gray-400 w-4 h-4 mr-3 flex-shrink-0" />
            <div className="flex flex-col flex-1 relative">
              <label htmlFor="header-date" className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5 cursor-pointer">
                When?
              </label>
              <input 
                id="header-date"
                ref={headerDateInputRef}
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent outline-none text-slate-900 text-sm font-bold cursor-pointer"
                style={{
                   // Custom styles to make the native date input look cleaner
                   color: date ? 'inherit' : '#d1d5db',
                   textTransform: 'uppercase'
                }}
              />
            </div>
          </div>

          {/* Action Segment */}
          <div className="p-1 flex items-stretch">
            <Link href="/search" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-5 flex items-center justify-center font-bold transition-colors shadow-sm">
              <Search className="w-4 h-4 lg:mr-2 flex-shrink-0" />
              <span className="text-sm hidden lg:inline">Search</span>
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-30 font-sans">
      <div className="bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-stretch">
        
        {/* Location Segment */}
        <div className="flex-1 flex items-center px-6 py-4 hover:bg-gray-50 transition-colors rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none cursor-pointer">
          <MapPin className="text-gray-400 w-6 h-6 mr-4 flex-shrink-0" />
          <div className="flex flex-col flex-1">
            <label htmlFor="location" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 cursor-pointer">
              Where are you going?
            </label>
            <input 
              id="location"
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, tours..." 
              className="w-full bg-transparent outline-none text-slate-900 font-bold placeholder:text-gray-300 placeholder:font-normal"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-gray-100 my-4"></div>
        <div className="md:hidden h-px bg-gray-100 mx-6"></div>

        {/* Date Segment */}
        <div 
          className="flex-1 flex items-center px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer relative"
          onClick={() => handleDateClick(heroDateInputRef)}
        >
          <Calendar className="text-gray-400 w-6 h-6 mr-4 flex-shrink-0" />
          <div className="flex flex-col flex-1">
            <label htmlFor="hero-date" className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1 cursor-pointer">
              When?
            </label>
             <input 
                id="hero-date"
                ref={heroDateInputRef}
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent outline-none text-slate-900 font-bold cursor-pointer"
                style={{
                   // Custom styles to make the native date input look cleaner
                   color: date ? 'inherit' : '#d1d5db',
                   textTransform: 'uppercase'
                }}
              />
          </div>
        </div>

        {/* Action Segment */}
        <div className="p-2 flex items-stretch md:w-auto w-full">
          <Link href="/search" className="w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-8 py-4 flex items-center justify-center font-bold transition-colors shadow-sm">
            <Search className="w-5 h-5 mr-2 flex-shrink-0" />
            <span>Search</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default TravelSearchBar;