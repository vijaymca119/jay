"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import TravelSearchBar from "./TravelSearchBar";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
      <nav
          className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
              isScrolled
                  ? "bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm"
                  : "bg-white/80 backdrop-blur-md border-b border-gray-100"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header Container */}
          <div className="relative flex items-center justify-between h-20">

            {/* Logo */}
            <div className="flex items-center flex-shrink-0 w-[180px] z-10">
              <Link href="/" className="flex items-center">
                <img
                    src="/TripezaGo.svg"
                    alt="TripezaGo"
                    className="w-[200px] h-[150px] object-contain"
                />
              </Link>
            </div>

            {/* Header Search Bar */}
            <div
                className={`absolute left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 transition-all duration-500 ${
                    isScrolled
                        ? "opacity-100 top-1/2 -translate-y-1/2 pointer-events-auto"
                        : "opacity-0 -translate-y-10 pointer-events-none"
                }`}
            >
              <TravelSearchBar variant="header" />
            </div>

            {/* Navigation */}
            <div className="hidden md:flex items-center justify-end gap-6 w-[180px] z-10">

              <Link
                  href="/#packages"
                  className="text-[15px] font-semibold text-slate-700 hover:text-orange-500 transition-colors duration-200"
              >
                Packages
              </Link>

              <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-300 whitespace-nowrap">
                Book a Trip
              </button>

            </div>

          </div>
        </div>
      </nav>
  );
};

export default Header;