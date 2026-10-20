"use client";

import React, { useState, useMemo } from 'react';
import { ChevronDown, Heart, Star, SlidersHorizontal } from 'lucide-react';
import ProductFilterSidebar, { FilterState } from './ProductFilterSidebar';
import Link from 'next/link';

interface Activity {
  id: string;
  image: string;
  badge?: 'Bestseller' | 'Likely to sell out';
  category: string;
  title: string;
  duration: string;
  features: string[];
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  location?: string;
}

const initialSearchResults: Activity[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=800',
    badge: 'Bestseller',
    category: 'ENTRY TICKET',
    title: 'Dubai: Burj Khalifa Level 124 and 125 Ticket',
    duration: '1 - 3 hours',
    features: ['Skip-the-line', 'Instant confirmation'],
    rating: 4.6,
    reviewCount: 35200,
    price: 45,
    location: 'Downtown Dubai'
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&q=80&w=800',
    badge: 'Likely to sell out',
    category: 'DESERT TOUR',
    title: 'Dubai: Premium Red Dunes, Camel Safari, & BBQ at Al Khayma',
    duration: '7+ hours / Full day',
    features: ['Instant confirmation', 'Hotel pickup included'],
    rating: 4.9,
    reviewCount: 22800,
    price: 85,
    originalPrice: 100,
    location: 'Desert'
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&q=80&w=800',
    category: 'WATER ACTIVITY',
    title: 'Dubai: Marina Yacht Tour with Breakfast or BBQ',
    duration: '1 - 3 hours',
    features: ['Instant confirmation', 'Live tour guide'],
    rating: 4.8,
    reviewCount: 8900,
    price: 55,
    location: 'Dubai Marina'
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1582672060624-cdac16853243?auto=format&fit=crop&q=80&w=800',
    badge: 'Bestseller',
    category: 'ENTRY TICKET',
    title: 'Dubai: Museum of the Future Ticket',
    duration: '1 - 3 hours',
    features: ['Skip-the-line', 'Instant confirmation'],
    rating: 4.7,
    reviewCount: 14500,
    price: 39,
    location: 'Downtown Dubai'
  }
];

const SearchResults: React.FC = () => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentFilters, setCurrentFilters] = useState<FilterState | null>(null);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating when clicking wishlist
    e.stopPropagation();
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleFilterChange = (newFilters: FilterState) => {
    setCurrentFilters(newFilters);
  };

  // Apply filters to search results
  const filteredResults = useMemo(() => {
    if (!currentFilters) return initialSearchResults;

    return initialSearchResults.filter(activity => {
      // Category filter
      if (currentFilters.categories.length > 0) {
        if (!currentFilters.categories.includes(activity.category)) {
          return false;
        }
      }

      // Duration filter
      if (currentFilters.duration.length > 0) {
         if (!currentFilters.duration.includes(activity.duration)) {
             return false;
         }
      }

      // Location filter
      if (currentFilters.locations.length > 0) {
         if (!activity.location || !currentFilters.locations.includes(activity.location)) {
            return false;
         }
      }

      // Features filter
      if (currentFilters.features.length > 0) {
         const hasAllSelectedFeatures = currentFilters.features.every(feature => 
            activity.features.includes(feature)
         );
         if (!hasAllSelectedFeatures) {
            return false;
         }
      }

      // Price filter
      const minPrice = currentFilters.priceRange.min === 'Min' ? 0 : parseInt(currentFilters.priceRange.min);
      const maxPrice = currentFilters.priceRange.max === 'Max' ? Infinity : parseInt(currentFilters.priceRange.max);
      
      if (activity.price < minPrice || activity.price > maxPrice) {
         return false;
      }

      return true;
    });
  }, [currentFilters]);

  return (
    <div className="bg-white font-sans text-slate-900 flex flex-col pt-20">
      
      {/* Page Header */}
      <div className="pt-6 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-2">Activities in Dubai</h1>
        <p className="text-lg text-slate-500 font-medium">{filteredResults.length} activities found</p>
      </div>

      {/* Sticky Filter Bar */}
      <div className="sticky top-20 z-40 bg-white border-y border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center overflow-x-auto hide-scrollbar gap-3 pb-1" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            
            {/* Filter Toggle Button (Mobile) */}
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="md:hidden whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold bg-gray-50 flex items-center"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2 text-gray-700" /> Filters
            </button>

            {/* Category Selectors */}
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors">
              Water activities
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors">
              Desert tours
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors">
              Entry tickets
            </button>

            <div className="w-px h-6 bg-gray-300 mx-1 flex-shrink-0"></div>

            {/* Dropdown Filters */}
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center">
              Date <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center">
              Price <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
            </button>
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center">
              Languages <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
            </button>
            
            <div className="flex-grow"></div>

            {/* Sort Dropdown */}
            <button className="whitespace-nowrap px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center ml-auto">
              Sort by: Recommended <ChevronDown className="w-4 h-4 ml-1 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-8 relative">
        
        {/* Desktop Sidebar Container */}
        <div className="hidden md:block flex-shrink-0 sticky top-[160px] h-[calc(100vh-160px)] z-30 bg-white">
            <ProductFilterSidebar isOpen={true} onClose={() => {}} onFilterChange={handleFilterChange} />
        </div>

        {/* Mobile Sidebar */}

        {/*<ProductFilterSidebar isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} onFilterChange={handleFilterChange} />*/}

        {/* Content Layout */}
        <div className="flex-grow overflow-y-auto">
          
          {/* Right Column - Activity List (Now taking up full available width) */}
          <div className="w-full flex flex-col gap-6 pb-20">
            {filteredResults.length === 0 ? (
               <div className="text-center py-20 text-gray-500">
                  <p className="text-xl font-bold">No activities match your filters.</p>
                  <p className="mt-2">Try adjusting your selections or clearing all filters.</p>
               </div>
            ) : (
              filteredResults.map((activity) => (
                <Link href="/experience" key={activity.id} className="flex flex-col sm:flex-row group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 bg-white cursor-pointer">
                  
                  {/* Card Image */}
                  <div className="relative w-full sm:w-72 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                    <img 
                      src={activity.image} 
                      alt={activity.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Badge */}
                    {activity.badge && (
                      <div className="absolute top-3 left-3">
                        <span className={`text-[11px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider shadow-sm
                          ${activity.badge === 'Likely to sell out' ? 'bg-red-600 text-white' : 'bg-blue-900 text-white'}
                        `}>
                          {activity.badge}
                        </span>
                      </div>
                    )}

                    {/* Wishlist Heart */}
                    <button 
                      onClick={(e) => toggleWishlist(activity.id, e)}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-sm z-10"
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(activity.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-col flex-grow p-4 sm:p-6">
                    <span className="text-xs font-bold text-slate-500 mb-1">{activity.category}</span>
                    <h3 className="text-xl font-bold text-slate-900 leading-tight mb-2 group-hover:text-orange-500 transition-colors">
                      {activity.title}
                    </h3>
                    <div className="text-sm text-slate-600 mb-4 flex items-center">
                      <span>{activity.duration} {activity.location && ` • ${activity.location}`}</span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {activity.features.map((feature, idx) => (
                        <span key={idx} className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded border border-green-200">
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Footer (Rating & Price) */}
                    <div className="mt-auto flex flex-row items-end justify-between border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-orange-500 text-orange-500" />
                        <span className="text-base font-bold text-slate-900">{activity.rating}</span>
                        <span className="text-sm text-slate-500">({activity.reviewCount.toLocaleString()})</span>
                      </div>
                      
                      <div className="flex flex-col items-end">
                        <span className="text-sm text-slate-500 font-medium mb-0.5">From</span>
                        <div className="flex items-baseline gap-2">
                          {activity.originalPrice && (
                            <span className="text-base text-slate-400 line-through">€{activity.originalPrice}</span>
                          )}
                          <span className="text-2xl font-extrabold text-slate-900">€{activity.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </Link>
              ))
            )}
          </div>

        </div>
      </div>
      
      {/* Mobile Floating Action Button */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
         <button 
            onClick={() => setIsFilterOpen(true)}
            className="bg-slate-900 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-slate-900/20 flex items-center"
          >
            <SlidersHorizontal className="w-5 h-5 mr-2" /> Filters
          </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
};

export default SearchResults;