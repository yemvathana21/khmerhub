import { Eye, Clock, MapPin, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Ad } from "../types";

interface AdGridProps {
  ads: Ad[];
  wishlist: string[];
  onToggleWishlist: (adId: string) => void;
  onSelectAd: (ad: Ad) => void;
  activeTab: "All" | "Popular" | "Recent";
  setActiveTab: (tab: "All" | "Popular" | "Recent") => void;
  onLoadMore: () => void;
  hasMore: boolean;
}

export default function AdGrid({
  ads,
  wishlist,
  onToggleWishlist,
  onSelectAd,
  activeTab,
  setActiveTab,
  onLoadMore,
  hasMore,
}: AdGridProps) {
  return (
    <div className="space-y-6">
      {/* Tab Filter Header */}
      <div className="flex justify-between items-center border-b border-gray-100 dark:border-slate-800 pb-3 flex-wrap gap-4 transition-colors duration-200">
        <h2 className="text-lg font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-1">
          Featured Ads
        </h2>

        {/* Tabs */}
        <div className="flex bg-gray-50 dark:bg-slate-900 p-1 rounded-xl border border-gray-100 dark:border-slate-800 transition-colors duration-200">
          {(["All", "Popular", "Recent"] as const).map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                    : "text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-300"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ads Grid */}
      {ads.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800 transition-colors duration-200">
          <div className="text-5xl mb-3">🔍</div>
          <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">No Ads Found</h3>
          <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 max-w-xs mx-auto font-medium">
            We couldn't find any listings matching your search, location, or price filters. Try adjusting them!
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {ads.map((ad) => {
              const isWishlisted = wishlist.includes(ad.id);

              return (
                <motion.div
                  key={ad.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800/80 overflow-hidden shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between cursor-pointer"
                  onClick={() => onSelectAd(ad)}
                >
                  {/* Thumbnail */}
                  <div className="h-44 bg-gray-100 dark:bg-slate-850 relative overflow-hidden">
                    <img
                      src={ad.imageUrl}
                      alt={ad.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Wishlist Heart button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent opening modal
                        onToggleWishlist(ad.id);
                      }}
                      className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs hover:bg-white dark:hover:bg-slate-800 p-2 rounded-full shadow-xs text-gray-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-500 transition-all cursor-pointer"
                      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    >
                      <Heart
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isWishlisted ? "fill-red-500 text-red-500 scale-110" : "text-gray-400 dark:text-slate-500"
                        }`}
                      />
                    </button>

                    {/* Condition badge */}
                    {ad.condition && (
                      <span className="absolute bottom-3 left-3 bg-slate-900/80 dark:bg-slate-950/80 backdrop-blur-xs text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider">
                        {ad.condition}
                      </span>
                    )}
                  </div>

                  {/* Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-black text-blue-600 dark:text-blue-400">
                          ${ad.price.toLocaleString()}
                        </span>
                        {ad.pricePeriod && (
                          <span className="text-[10px] text-gray-400 dark:text-slate-500 font-bold">
                            /{ad.pricePeriod}
                          </span>
                        )}
                      </div>

                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-2 leading-relaxed min-h-[36px] group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {ad.title}
                      </h4>
                    </div>

                    {/* Location and Time metadata */}
                    <div className="border-t border-gray-50 dark:border-slate-800 pt-2.5 flex justify-between items-center text-[10px] text-gray-400 dark:text-slate-500 font-bold">
                      <span className="flex items-center gap-1 text-gray-500 dark:text-slate-400 font-semibold">
                        <MapPin className="w-3 h-3 text-gray-400 dark:text-slate-500" />
                        {ad.location}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500 dark:text-slate-400 font-medium">
                        <Clock className="w-3 h-3 text-gray-400 dark:text-slate-500" />
                        {ad.timeAgo}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Load More Button */}
      {hasMore && ads.length > 0 && (
        <div className="w-full text-center pt-4">
          <button
            onClick={onLoadMore}
            className="bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs px-6 py-3 border border-gray-200 dark:border-slate-800 rounded-xl shadow-xs hover:shadow-md hover:border-gray-300 dark:hover:border-slate-700 active:scale-95 transition-all cursor-pointer"
          >
            Load More Ads
          </button>
        </div>
      )}
    </div>
  );
}
