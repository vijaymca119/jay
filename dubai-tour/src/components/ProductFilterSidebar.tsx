"use client";

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, X, MapPin } from 'lucide-react';

export interface FilterState {
  categories: string[];
  priceRange: {
    min: string;
    max: string;
  };
  duration: string[];
  features: string[];
  locations: string[];
}

interface ProductFilterSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onFilterChange?: (filters: FilterState) => void;
}

const ProductFilterSidebar: React.FC<ProductFilterSidebarProps> = ({ isOpen, onClose, onFilterChange }) => {
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    priceRange: { min: 'Min', max: 'Max' },
    duration: [],
    features: [],
    locations: []
  });

  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    duration: true,
    features: true,
    location: true
  });

  const [locationSearch, setLocationSearch] = useState('');

  // Dubai specific filter data
  const locationsList = ['Downtown Dubai', 'Dubai Marina', 'Palm Jumeirah', 'Deira', 'Jumeirah Beach Residence', 'Bur Dubai', 'Dubai Creek', 'Al Barsha', 'Desert'];
  const filteredLocations = locationsList.filter(loc => loc.toLowerCase().includes(locationSearch.toLowerCase()));

  const categories = [
    { id: 'WATER ACTIVITY', label: 'Water Activities' },
    { id: 'DESERT TOUR', label: 'Desert Tours' },
    { id: 'ENTRY TICKET', label: 'Entry Tickets' },
    { id: 'GUIDED TOUR', label: 'Guided Tours' },
    { id: 'CRUISES', label: 'Cruises & Boat Tours' }
  ];

  // Call onFilterChange initially to set up default state
  useEffect(() => {
     if(onFilterChange) {
         onFilterChange(filters);
     }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFilterChange = <K extends keyof FilterState>(type: K, value: string | { min?: string, max?: string }) => {
    let updatedFilters: FilterState;

    setFilters(prevFilters => {
        const newFilters = { ...prevFilters };
        
        if (type === 'priceRange' && typeof value === 'object') {
          newFilters.priceRange = { ...newFilters.priceRange, ...value };
        } else if (typeof value === 'string') {
          const arr = newFilters[type] as string[];
          if (arr.includes(value)) {
            (newFilters[type] as string[]) = arr.filter(item => item !== value);
          } else {
            (newFilters[type] as string[]) = [...arr, value];
          }
        }
        
        updatedFilters = newFilters;
        console.log('Updated Filters:', newFilters);
        return newFilters;
    });
    
    // Use a timeout to ensure the state has updated before notifying parent
    setTimeout(() => {
        if (onFilterChange && updatedFilters) {
            onFilterChange(updatedFilters);
        }
    }, 0);
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const clearAll = () => {
    const cleared = {
      categories: [],
      priceRange: { min: 'Min', max: 'Max' },
      duration: [],
      features: [],
      locations: []
    };
    setFilters(cleared);
    
    // Notify parent component
    if (onFilterChange) {
      onFilterChange(cleared);
    }
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-white text-slate-900 w-full md:w-72 border-r border-gray-200 overflow-y-auto pb-20 md:pb-0 font-sans text-sm">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-200 sticky top-0 bg-white z-10 shadow-sm">
        <h2 className="text-lg font-extrabold text-slate-900">Filters</h2>
        <div className="flex items-center gap-4">
          <button onClick={clearAll} className="text-xs font-bold text-orange-500 uppercase tracking-wider hover:text-orange-600 transition-colors">
            Clear All
          </button>
          <button onClick={onClose} className="md:hidden text-gray-400 hover:text-slate-900 bg-gray-100 p-1.5 rounded-full transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Categories (Dubai Themes) */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('categories')}>
          <h3 className="font-bold text-[11px] uppercase tracking-widest text-slate-500">Activity Type</h3>
          {expandedSections.categories ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
        {expandedSections.categories && (
          <div className="flex flex-col gap-3">
            {categories.map(cat => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={filters.categories.includes(cat.id)}
                    onChange={() => handleFilterChange('categories', cat.id)}
                    className="peer appearance-none w-4 h-4 border border-gray-300 rounded cursor-pointer checked:bg-orange-500 checked:border-orange-500 transition-all"
                  />
                  <svg className="absolute w-3 h-3 left-0.5 top-0.5 pointer-events-none hidden peer-checked:block text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors">{cat.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center cursor-pointer mb-4" onClick={() => toggleSection('price')}>
          <h3 className="font-bold text-[11px] uppercase tracking-widest text-slate-500">Price per person</h3>
          {expandedSections.price ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
        {expandedSections.price && (
          <div className="flex flex-col gap-4">
            <div className="h-1.5 bg-gray-200 w-full rounded-full relative mt-2">
              {/* Dummy slider representation */}
              <div className="absolute left-[10%] right-[30%] h-full bg-orange-500 rounded-full"></div>
              <div className="absolute left-[10%] top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-orange-500 rounded-full shadow-sm cursor-pointer"></div>
              <div className="absolute right-[30%] top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-white border-2 border-orange-500 rounded-full shadow-sm cursor-pointer"></div>
            </div>
            <div className="flex items-center justify-between gap-3 mt-3">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">€</span>
                <select 
                  value={filters.priceRange.min} 
                  onChange={(e) => handleFilterChange('priceRange', { min: e.target.value })}
                  className="w-full pl-7 pr-2 py-2 border border-gray-300 rounded-lg text-sm bg-white outline-none focus:border-orange-500 font-medium text-slate-700 appearance-none"
                >
                  <option value="Min">0</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
              <span className="text-gray-400 text-xs font-bold uppercase">to</span>
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">€</span>
                <select 
                  value={filters.priceRange.max} 
                  onChange={(e) => handleFilterChange('priceRange', { max: e.target.value })}
                  className="w-full pl-7 pr-2 py-2 border border-gray-300 rounded-lg text-sm bg-white outline-none focus:border-orange-500 font-medium text-slate-700 appearance-none"
                >
                  <option value="Max">500+</option>
                  <option value="200">200</option>
                  <option value="300">300</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Location Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('location')}>
          <h3 className="font-bold text-[11px] uppercase tracking-widest text-slate-500">Location / Neighborhood</h3>
          {expandedSections.location ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
        {expandedSections.location && (
          <div className="mt-2 flex flex-col gap-3">
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search neighborhood" 
                value={locationSearch}
                onChange={(e) => setLocationSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-orange-500 focus:bg-white transition-colors placeholder:text-gray-400 font-medium text-slate-700"
              />
            </div>
            <div className="flex flex-col gap-3 max-h-48 overflow-y-auto hide-scrollbar pt-1 pr-1">
              {filteredLocations.map(location => (
                <label key={location} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input 
                      type="checkbox" 
                      checked={filters.locations.includes(location)}
                      onChange={() => handleFilterChange('locations', location)}
                      className="peer appearance-none w-4 h-4 border border-gray-300 rounded cursor-pointer checked:bg-orange-500 checked:border-orange-500 transition-all"
                    />
                    <svg className="absolute w-3 h-3 left-0.5 top-0.5 pointer-events-none hidden peer-checked:block text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors">{location}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Duration */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('duration')}>
          <h3 className="font-bold text-[11px] uppercase tracking-widest text-slate-500">Duration</h3>
          {expandedSections.duration ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
        {expandedSections.duration && (
          <div className="mt-2 flex flex-col gap-3">
            {[
              { id: '1 - 3 hours', label: '1 - 3 hours' },
              { id: '4 - 6 hours', label: '4 - 6 hours' },
              { id: '7+ hours / Full day', label: '7+ hours / Full day' }
            ].map(duration => (
              <label key={duration.id} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={filters.duration.includes(duration.id)}
                    onChange={() => handleFilterChange('duration', duration.id)}
                    className="peer appearance-none w-4 h-4 border border-gray-300 rounded cursor-pointer checked:bg-orange-500 checked:border-orange-500 transition-all"
                  />
                  <svg className="absolute w-3 h-3 left-0.5 top-0.5 pointer-events-none hidden peer-checked:block text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors">{duration.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Features / Services */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex justify-between items-center cursor-pointer mb-3" onClick={() => toggleSection('features')}>
          <h3 className="font-bold text-[11px] uppercase tracking-widest text-slate-500">Features</h3>
          {expandedSections.features ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
        {expandedSections.features && (
          <div className="mt-2 flex flex-col gap-3">
            {[
              { id: 'Skip-the-line', label: 'Skip-the-line' },
              { id: 'Instant confirmation', label: 'Instant confirmation' },
              { id: 'Hotel pickup included', label: 'Hotel pickup included' },
              { id: 'Live tour guide', label: 'Live tour guide' }
            ].map(feature => (
              <label key={feature.id} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={filters.features.includes(feature.id)}
                    onChange={() => handleFilterChange('features', feature.id)}
                    className="peer appearance-none w-4 h-4 border border-gray-300 rounded cursor-pointer checked:bg-orange-500 checked:border-orange-500 transition-all"
                  />
                  <svg className="absolute w-3 h-3 left-0.5 top-0.5 pointer-events-none hidden peer-checked:block text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
                <span className="text-slate-700 font-medium group-hover:text-slate-900 transition-colors">{feature.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .hide-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .hide-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
        .hide-scrollbar:hover::-webkit-scrollbar-thumb {
          background-color: #94a3b8;
        }
      `}} />
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block h-full rounded-2xl overflow-hidden shadow-sm border border-gray-200">
        {sidebarContent}
      </div>

      {/* Mobile Slide-over Panel */}
      <div className={`md:hidden fixed inset-0 z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
        
        {/* Panel */}
        <div className={`absolute top-0 right-0 w-[85%] max-w-sm h-full bg-white shadow-2xl transition-transform duration-300 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex-grow overflow-hidden">
             {sidebarContent}
          </div>
          
          {/* Mobile Footer Actions */}
          <div className="p-4 border-t border-gray-200 bg-white grid grid-cols-2 gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
             <button onClick={clearAll} className="py-3 px-4 font-bold text-slate-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors">
               Reset
             </button>
             <button onClick={onClose} className="py-3 px-4 font-bold text-white bg-orange-500 rounded-xl hover:bg-orange-600 transition-colors shadow-md shadow-orange-500/20">
               Apply Filters
             </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductFilterSidebar;