"use client";

import React, { useState, useEffect } from 'react';
import { 
  Heart, Share, ChevronRight, Star, Clock, Calendar, 
  Smartphone, Globe, Check, X, Info, ShieldAlert,
  Users
} from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1582672060624-cdac16853243?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1546412414-e1885259563a?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1561577553-68fb8a834241?auto=format&fit=crop&q=80&w=800"
];

const ExperienceDetail: React.FC = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [isWishlist, setIsWishlist] = useState(false);
  const [date, setDate] = useState('');
  const [participants, setParticipants] = useState(2);

  // Handle scroll spy for sticky sub-nav
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'important-info'];
      const scrollPosition = window.scrollY + 200; // Offset for sticky header

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const elementTop = top + window.scrollY;
          const elementBottom = bottom + window.scrollY;

          if (scrollPosition >= elementTop && scrollPosition < elementBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 120, // Offset for sticky headers
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <div className="bg-white font-sans text-slate-900 pb-20 pt-20">
      
      {/* Breadcrumbs & Top Actions */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-4 flex justify-between items-center">
        <div className="flex items-center text-sm text-slate-500 gap-2">
          <span className="hover:text-orange-500 cursor-pointer transition-colors hidden sm:inline">Home</span>
          <ChevronRight className="w-3 h-3 hidden sm:inline" />
          <span className="hover:text-orange-500 cursor-pointer transition-colors hidden md:inline">United Arab Emirates</span>
          <ChevronRight className="w-3 h-3 hidden md:inline" />
          <span className="hover:text-orange-500 cursor-pointer transition-colors hidden sm:inline">Dubai</span>
          <ChevronRight className="w-3 h-3 hidden sm:inline" />
          <span className="text-slate-900 font-semibold truncate max-w-[200px] sm:max-w-xs">Burj Khalifa Level 124 and 125 Ticket</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-sm font-semibold hover:text-orange-500 transition-colors">
            <Share className="w-4 h-4" /> <span className="hidden sm:inline">Share</span>
          </button>
          <button 
            onClick={() => setIsWishlist(!isWishlist)}
            className="flex items-center gap-2 text-sm font-semibold hover:text-red-500 transition-colors"
          >
            <Heart className={`w-4 h-4 ${isWishlist ? 'fill-red-500 text-red-500' : ''}`} /> 
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </div>

      {/* Hero Gallery (Bento Box) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 md:h-[450px] rounded-2xl overflow-hidden relative group">
          {/* Main large image */}
          <div className="md:col-span-2 md:row-span-2 h-64 md:h-full relative cursor-pointer overflow-hidden">
            <img src={images[0]} alt="Main experience" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          {/* Smaller images */}
          <div className="hidden md:block relative cursor-pointer overflow-hidden">
            <img src={images[1]} alt="Gallery 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="hidden md:block relative cursor-pointer overflow-hidden">
            <img src={images[2]} alt="Gallery 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="hidden md:block relative cursor-pointer overflow-hidden">
            <img src={images[3]} alt="Gallery 3" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="hidden md:block relative cursor-pointer overflow-hidden">
            <img src={images[4]} alt="Gallery 4" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center hover:bg-black/50 transition-colors">
               <span className="text-white font-bold text-lg flex items-center gap-2">
                 See all photos
               </span>
            </div>
          </div>
          
          {/* Mobile view all photos button */}
          <button className="md:hidden absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm text-slate-900 font-bold py-2 px-4 rounded-xl shadow-lg border border-gray-200 text-sm">
            See all 12 photos
          </button>
        </div>
      </div>

      {/* Main Layout - 70/30 Split */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 relative">
          
          {/* Left Column - Content (70%) */}
          <div className="w-full lg:w-[68%]">
            
            {/* Title & Badge */}
            <div className="mb-6">
              <span className="inline-block bg-orange-100 text-orange-700 text-xs font-extrabold uppercase tracking-wider py-1 px-2 rounded mb-3">
                Bestseller
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-4">
                Dubai: Burj Khalifa Level 124 and 125 Ticket
              </h1>
              
              <div className="flex items-center flex-wrap gap-4 text-sm font-medium">
                <div className="flex items-center gap-1 text-orange-500 cursor-pointer hover:underline">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-slate-900 font-bold text-base">4.6</span>
                  <span className="text-slate-500">(35,200 reviews)</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-300 hidden sm:block"></div>
                <span className="text-slate-600">Activity provider: <span className="text-orange-500 hover:underline cursor-pointer">Burj Khalifa Tours</span></span>
              </div>
            </div>

            {/* Sticky Sub-Nav */}
            <div className="sticky top-20 z-30 bg-white border-b border-gray-200 mt-8 mb-8 -mx-4 sm:mx-0 px-4 sm:px-0">
              <div className="flex overflow-x-auto hide-scrollbar gap-8">
                {['About', 'Experience', 'Important Info'].map((item) => {
                  const id = item.toLowerCase().replace(' ', '-');
                  return (
                    <button 
                      key={id}
                      onClick={() => scrollToSection(id)}
                      className={`whitespace-nowrap py-4 font-bold text-sm transition-colors border-b-2 ${
                        activeSection === id ? 'border-orange-500 text-orange-500' : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* About / At a Glance */}
            <section id="about" className="mb-12 scroll-mt-40">
              <h2 className="text-2xl font-bold mb-6">About this activity</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4">
                <div className="flex gap-4">
                  <Calendar className="w-6 h-6 text-slate-700 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900">Free cancellation</h3>
                    <p className="text-sm text-slate-600 mt-1">Cancel up to 24 hours in advance for a full refund</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-slate-700 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900">Duration</h3>
                    <p className="text-sm text-slate-600 mt-1">1.5 - 2 hours. Check availability to see starting times.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Smartphone className="w-6 h-6 text-slate-700 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900">Mobile ticketing</h3>
                    <p className="text-sm text-slate-600 mt-1">Use your phone or print your voucher</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Globe className="w-6 h-6 text-slate-700 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900">Live tour guide</h3>
                    <p className="text-sm text-slate-600 mt-1">English, Arabic, French, Spanish</p>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-200 mb-12" />

            {/* Experience (Description & Includes) */}
            <section id="experience" className="mb-12 scroll-mt-40">
              <h2 className="text-2xl font-bold mb-6">Experience</h2>
              
              <div className="mb-8">
                <h3 className="text-lg font-bold mb-3">Full Description</h3>
                <div className="text-slate-600 space-y-4 leading-relaxed">
                  <p>
                    Marvel at the breathtaking views of Dubai from the observation deck of the iconic Burj Khalifa, the world&apos;s tallest building. Ascend 124 floors in a high-speed elevator and step out onto the outdoor terrace for a 360-degree panorama of the city, ocean, and desert.
                  </p>
                  <p>
                    Your ticket includes access to both Level 124 and Level 125. On Level 125, experience a spacious deck decorated in Arabic mashrabiya and enjoy stunning 360-degree views. Capture your memorable moments with high-powered telescopes and professional photography options.
                  </p>
                  <p>
                    Watch the spectacular Dubai Fountain show from a unique vantage point above, especially stunning during the evening hours.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4">Includes</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Entrance ticket to Level 124 and 125</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Access to outdoor observation terrace</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>Use of viewing telescopes</span>
                    </li>
                  </ul>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-slate-700">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>Souvenir photographs (available for purchase)</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>Audio guide</span>
                    </li>
                    <li className="flex items-start gap-3 text-slate-700">
                      <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>Hotel pickup and drop-off</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <hr className="border-gray-200 mb-12" />

            {/* Important Information */}
            <section id="important-info" className="mb-12 scroll-mt-40">
              <h2 className="text-2xl font-bold mb-6">Important Information</h2>
              
              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 mb-8 flex gap-4">
                <Info className="w-6 h-6 text-orange-500 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Know before you go</h3>
                  <ul className="list-disc pl-5 text-slate-700 space-y-1 mt-2 text-sm">
                    <li>The time you select during booking is the entry time to the Burj Khalifa</li>
                    <li>Please arrive 15 minutes before your scheduled entry time</li>
                    <li>During peak hours, there may be a wait for the elevators</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold mb-3 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-slate-500" /> What to bring
                  </h3>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Passport or ID card</li>
                    <li>• Booking voucher (printed or mobile)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-3 flex items-center gap-2">
                    <X className="w-5 h-5 text-red-500" /> Not allowed
                  </h3>
                  <ul className="space-y-2 text-slate-600">
                    <li>• Luggage or large bags</li>
                    <li>• Outside food or drinks</li>
                    <li>• Professional camera equipment</li>
                  </ul>
                </div>
              </div>
            </section>

          </div>

          {/* Right Column - Sticky Booking Widget (30%) */}
          <div className="w-full lg:w-[32%] relative">
            <div className="sticky top-40 bg-white border border-gray-200 rounded-3xl shadow-xl p-6 z-20">
              
              <div className="mb-6">
                <span className="text-slate-500 font-medium line-through mr-2">€55.00</span>
                <span className="text-2xl font-extrabold text-slate-900">€45.00</span>
                <span className="text-slate-500 font-medium"> per person</span>
              </div>

              {/* Form Inputs */}
              <div className="space-y-4 mb-6">
                <div className="relative">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Select date</label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-slate-900 font-semibold focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all cursor-pointer"
                      style={{ color: date ? 'inherit' : '#94a3b8' }}
                    />
                  </div>
                </div>

                <div className="relative">
                   <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Participants</label>
                   <div className="flex items-center justify-between border border-gray-300 rounded-xl p-2">
                     <div className="flex items-center gap-3 pl-2">
                       <Users className="w-5 h-5 text-slate-400" />
                       <span className="font-semibold text-slate-900">{participants} Adult{participants !== 1 ? 's' : ''}</span>
                     </div>
                     <div className="flex items-center gap-3 pr-1">
                       <button 
                         onClick={() => setParticipants(Math.max(1, participants - 1))}
                         className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-slate-600 hover:bg-gray-200"
                         disabled={participants <= 1}
                       >-</button>
                       <span className="font-bold w-4 text-center">{participants}</span>
                       <button 
                         onClick={() => setParticipants(participants + 1)}
                         className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-slate-600 hover:bg-gray-200"
                       >+</button>
                     </div>
                   </div>
                </div>
              </div>

              {/* Action Buttons */}
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-colors shadow-md shadow-orange-500/20 mb-4 text-lg">
                Check availability
              </button>

              <button className="w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 font-bold py-3 px-6 rounded-xl transition-colors mb-4 flex items-center justify-center gap-2">
                Keep as a gift
              </button>
              
              <div className="text-center text-sm text-slate-500">
                <p className="flex items-center justify-center gap-1.5 mb-1">
                  <Check className="w-4 h-4 text-green-500" /> Free cancellation available
                </p>
                <p>No hidden fees.</p>
              </div>

            </div>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </div>
  );
};

export default ExperienceDetail;