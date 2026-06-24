import { useState, useEffect } from "react";
import { ArrowRight, ShoppingBag, Sparkles, Star, Smartphone, Heart, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeroProps {
  onOpenPostAd: () => void;
  onExploreAds: () => void;
}

export default function Hero({ onOpenPostAd, onExploreAds }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Buy & Sell Anything",
      subtitle: "Join thousands of buyers and sellers near you. Find great deals today!",
      accent: "Free, Fast, & Local",
    },
    {
      title: "Find Your Perfect Deal",
      subtitle: "Browse thousands of verified products from trusted members in your local community.",
      accent: "100% Verified Sellers",
    },
    {
      title: "Declutter & Earn Cash",
      subtitle: "Post your unused items in under 30 seconds and find local buyers immediately.",
      accent: "Instant Local Listing",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-blue-50/40 dark:bg-slate-950/20 py-8 px-4 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-radial from-white dark:from-slate-900 via-white/80 dark:via-slate-900/80 to-transparent rounded-3xl p-6 sm:p-10 border border-blue-50/50 dark:border-slate-800 shadow-xs relative transition-colors duration-200">
        
        {/* Floating badge */}
        <div className="absolute top-4 left-6 sm:top-6 sm:left-10 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold text-[10px] sm:text-xs px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs uppercase tracking-wider z-10">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" /> {slides[activeSlide].accent}
        </div>

        {/* Left column: Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center h-full relative z-10 pt-4">
          <div className="min-h-[180px] sm:min-h-[220px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-4"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                  {slides[activeSlide].title.split(" ").map((word, idx) => {
                    const isLastTwo = idx >= slides[activeSlide].title.split(" ").length - 2;
                    return (
                      <span key={idx} className={isLastTwo && activeSlide === 0 ? "text-blue-600 block sm:inline" : "text-slate-900 dark:text-white"}>
                        {word}{" "}
                      </span>
                    );
                  })}
                </h1>
                <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 max-w-xl font-medium leading-relaxed">
                  {slides[activeSlide].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-6">
            <button
              onClick={onExploreAds}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-500/10 cursor-pointer flex items-center gap-2"
            >
              Buy Now
            </button>
            <button
              onClick={onOpenPostAd}
              className="bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-750 text-blue-600 dark:text-blue-400 font-bold text-sm px-6 py-3.5 rounded-xl border border-blue-200 dark:border-slate-700 transition-all hover:scale-105 active:scale-95 shadow-xs hover:border-blue-300 cursor-pointer flex items-center gap-2"
            >
              Sell Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dot navigation */}
          <div className="flex items-center gap-2 mt-8">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx ? "w-6 bg-blue-600 dark:bg-blue-500" : "w-2 bg-blue-200 dark:bg-slate-700 hover:bg-blue-300 dark:hover:bg-slate-600"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Right column: Compound Visuals */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[420px]">
          {/* Ambient glowing circles */}
          <div className="absolute w-72 h-72 rounded-full bg-blue-200/30 dark:bg-blue-900/10 blur-3xl -z-10 animate-pulse" />
          <div className="absolute w-48 h-48 rounded-full bg-orange-100/30 dark:bg-orange-950/10 blur-2xl -z-10 bottom-10 right-10" />

          {/* Floor Lamp Illustration */}
          <div className="absolute left-1 sm:left-4 bottom-14 w-20 h-52 -z-10 opacity-70">
            <img
              src="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=300&h=600"
              alt="Floor Lamp"
              className="w-full h-full object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Beautiful Armchair Graphic */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-64 h-64 sm:w-80 sm:h-80 relative"
          >
            <img
              src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600&h=600"
              alt="Cozy Armchair"
              className="w-full h-full object-contain drop-shadow-2xl"
              referrerPolicy="no-referrer"
            />
            {/* Shadows */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4/5 h-4 bg-slate-900/10 dark:bg-slate-950/40 blur-md rounded-full -z-10" />
          </motion.div>

          {/* Smartphone Overlay on the Right */}
          <motion.div
            initial={{ x: 50, y: 30, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hidden sm:flex absolute right-0 bottom-4 w-44 h-72 sm:w-48 sm:h-80 bg-slate-950 rounded-[32px] p-2 shadow-2xl border-[3px] border-slate-800 flex-col overflow-hidden"
          >
            {/* Speaker & camera cutout (notch) */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-slate-950 rounded-full flex items-center justify-between px-2.5 z-30">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              <div className="w-5 h-0.5 rounded-full bg-slate-800" />
            </div>

            {/* Inner Phone Screen Content */}
            <div className="flex-1 bg-gray-50 dark:bg-slate-900 rounded-[24px] overflow-hidden flex flex-col text-[8px] relative pt-4">
              {/* Fake status bar */}
              <div className="px-3 py-1 flex justify-between items-center text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-950">
                <span className="font-semibold font-mono">11:00</span>
                <span className="flex items-center gap-1">5G 📶 🔋</span>
              </div>

              {/* Phone Header */}
              <div className="p-1.5 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
                <span className="font-extrabold text-[9px] text-blue-600 dark:text-blue-400">MarketPlace</span>
                <Search className="w-2.5 h-2.5 text-gray-400" />
              </div>

              {/* Scrollable phone content */}
              <div className="flex-1 overflow-y-auto p-1.5 space-y-2">
                {/* Popular Categories in mini */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-700 dark:text-slate-300">Categories</span>
                    <span className="text-[6px] text-blue-500">all</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    <div className="bg-white dark:bg-slate-950 p-1 rounded-sm border border-gray-100 dark:border-slate-800 flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 font-bold">🚗</div>
                      <span className="text-[5px] scale-90 text-slate-600 dark:text-slate-400">Vehicles</span>
                    </div>
                    <div className="bg-white dark:bg-slate-950 p-1 rounded-sm border border-gray-100 dark:border-slate-800 flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-orange-50 dark:bg-orange-950/40 flex items-center justify-center text-orange-600 font-bold">🏠</div>
                      <span className="text-[5px] scale-90 text-slate-600 dark:text-slate-400">Property</span>
                    </div>
                    <div className="bg-white dark:bg-slate-950 p-1 rounded-sm border border-gray-100 dark:border-slate-800 flex flex-col items-center gap-0.5">
                      <div className="w-4 h-4 rounded-full bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center text-purple-600 font-bold">💻</div>
                      <span className="text-[5px] scale-90 text-slate-600 dark:text-slate-400">Electronics</span>
                    </div>
                  </div>
                </div>

                {/* Ads section */}
                <div className="space-y-1">
                  <span className="font-bold text-gray-700 dark:text-slate-300 block">Featured Ads</span>
                  <div className="grid grid-cols-2 gap-1">
                    <div className="bg-white dark:bg-slate-950 rounded-md overflow-hidden border border-gray-100 dark:border-slate-800 shadow-3xs">
                      <div className="h-10 bg-slate-200 relative">
                        <img
                          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=150&h=110"
                          alt="mini 1"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <Heart className="absolute top-0.5 right-0.5 w-1.5 h-1.5 text-red-500 fill-red-500" />
                      </div>
                      <div className="p-1 space-y-0.5">
                        <span className="text-blue-600 font-bold">$32,500</span>
                        <p className="text-[5px] font-bold text-gray-600 dark:text-slate-400 truncate">Toyota RAV4 2020</p>
                      </div>
                    </div>
                    <div className="bg-white dark:bg-slate-950 rounded-md overflow-hidden border border-gray-100 dark:border-slate-800 shadow-3xs">
                      <div className="h-10 bg-slate-200 relative">
                        <img
                          src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=150&h=110"
                          alt="mini 2"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-1 space-y-0.5">
                        <span className="text-blue-600 font-bold">$1,150</span>
                        <p className="text-[5px] font-bold text-gray-600 dark:text-slate-400 truncate">iPhone 14 Pro Max</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone Footer Nav */}
              <div className="p-1 bg-white dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 flex justify-around text-gray-400 text-[6px]">
                <span className="text-blue-600 font-bold flex flex-col items-center">🏠 Home</span>
                <span className="flex flex-col items-center">🔍 Search</span>
                <span className="flex flex-col items-center">➕ Post</span>
                <span className="flex flex-col items-center">👤 Profile</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
