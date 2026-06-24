import { useState, useEffect } from "react";
import { MapPin, DollarSign, SlidersHorizontal, ChevronDown, ChevronUp } from "lucide-react";

interface LeftSidebarProps {
  locations: string[];
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  priceRange: { min: number; max: number };
  setPriceRange: (range: { min: number; max: number }) => void;
}

export default function LeftSidebar({
  locations,
  selectedLocation,
  setSelectedLocation,
  priceRange,
  setPriceRange,
}: LeftSidebarProps) {
  const [minInput, setMinInput] = useState(priceRange.min.toString());
  const [maxInput, setMaxInput] = useState(priceRange.max.toString());
  const [sliderVal, setSliderVal] = useState(priceRange.max);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  useEffect(() => {
    setMinInput(priceRange.min.toString());
    setMaxInput(priceRange.max.toString());
    setSliderVal(priceRange.max);
  }, [priceRange.min, priceRange.max]);

  const handleMinChange = (val: string) => {
    setMinInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed >= 0) {
      setPriceRange({ ...priceRange, min: parsed });
    }
  };

  const handleMaxChange = (val: string) => {
    setMaxInput(val);
    const parsed = parseFloat(val);
    if (!isNaN(parsed) && parsed >= priceRange.min) {
      setPriceRange({ ...priceRange, max: parsed });
    }
  };

  const handleSliderChange = (val: number) => {
    setSliderVal(val);
    setPriceRange({ ...priceRange, max: val });
  };

  const hasActiveFilters = selectedLocation !== "All" || priceRange.min > 0 || priceRange.max < 40000;

  return (
    <div className="w-full space-y-4">
      {/* Collapsible Mobile Bar */}
      <button
        onClick={() => setIsMobileExpanded(!isMobileExpanded)}
        className="w-full lg:hidden bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex items-center justify-between font-bold text-slate-800 dark:text-slate-100 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2 text-xs">
          <SlidersHorizontal className="w-4 h-4 text-blue-600" />
          Filter & Location Controls
          {hasActiveFilters && (
            <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full text-[9px] font-black">Active</span>
          )}
        </span>
        {isMobileExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {/* Filter Cards - Collapsible on Mobile, always open on Desktop */}
      <div className={`${isMobileExpanded ? "block" : "hidden"} lg:block space-y-6`}>
        {/* Location Filter Card */}
        <div id="filter-location-card" className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-600" /> Filter by Location
          </h3>
          <div className="relative">
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-semibold text-gray-700 dark:text-slate-300 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer appearance-none"
            >
              <option value="All">Select Location (All)</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 text-xs">
              ▼
            </div>
          </div>
        </div>

        {/* Price Range Filter Card */}
        <div id="filter-price-card" className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-blue-600" /> Price Range
          </h3>
          
          {/* Slider */}
          <div className="space-y-2 mb-4">
            <input
              type="range"
              min="0"
              max="40000"
              step="100"
              value={sliderVal}
              onChange={(e) => handleSliderChange(Number(e.target.value))}
              className="w-full h-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-hidden"
            />
            <div className="flex justify-between text-[10px] font-bold text-gray-400 dark:text-slate-500">
              <span>$0</span>
              <span>$40,000+</span>
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Min Price</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-gray-400 dark:text-slate-500 font-bold">$</span>
                <input
                  type="number"
                  placeholder="0"
                  value={minInput}
                  onChange={(e) => handleMinChange(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl pl-6 pr-2 py-2 text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-hidden focus:border-blue-500"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase">Max Price</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-gray-400 dark:text-slate-500 font-bold">$</span>
                <input
                  type="number"
                  placeholder="10,000"
                  value={maxInput}
                  onChange={(e) => handleMaxChange(e.target.value)}
                  className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl pl-6 pr-2 py-2 text-xs font-bold text-slate-800 dark:text-slate-100 focus:outline-hidden focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Get the App Card */}
        <div id="get-app-card" className="bg-gray-50 dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Get the App</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">Buy and sell on the go easily</p>
          </div>
          
          <div className="space-y-2.5">
            <a
              href="#"
              className="flex items-center gap-3 bg-slate-900 dark:bg-slate-800 hover:bg-slate-850 dark:hover:bg-slate-700 text-white rounded-xl p-3 shadow-xs hover:shadow-md transition-all group border dark:border-slate-700"
            >
              <div className="bg-white/10 p-1.5 rounded-lg group-hover:bg-white/15 transition-all text-white">
                🤖
              </div>
              <div className="text-left">
                <span className="text-[9px] font-medium text-gray-400 dark:text-slate-400 block uppercase tracking-wider">Get it on</span>
                <span className="text-xs font-bold font-sans">Google Play</span>
              </div>
            </a>

            <a
              href="#"
              className="flex items-center gap-3 bg-slate-900 dark:bg-slate-800 hover:bg-slate-850 dark:hover:bg-slate-700 text-white rounded-xl p-3 shadow-xs hover:shadow-md transition-all group border dark:border-slate-700"
            >
              <div className="bg-white/10 p-1.5 rounded-lg group-hover:bg-white/15 transition-all text-white">
                🍎
              </div>
              <div className="text-left">
                <span className="text-[9px] font-medium text-gray-400 dark:text-slate-400 block uppercase tracking-wider">Download on the</span>
                <span className="text-xs font-bold font-sans">App Store</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
