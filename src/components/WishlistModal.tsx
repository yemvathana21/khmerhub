import { X, Trash2, ShoppingBag, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Ad } from "../types";

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistedAds: Ad[];
  onRemoveFromWishlist: (adId: string) => void;
  onSelectAd: (ad: Ad) => void;
}

export default function WishlistModal({
  isOpen,
  onClose,
  wishlistedAds,
  onRemoveFromWishlist,
  onSelectAd,
}: WishlistModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-xs flex justify-end z-50">
      {/* Background overlay */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Slideout Content */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 220 }}
        className="w-full max-w-sm bg-white dark:bg-slate-900 h-full relative z-10 flex flex-col shadow-2xl border-l dark:border-slate-800 transition-colors duration-200"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50 dark:bg-slate-950">
          <div>
            <h3 className="text-sm font-black text-slate-950 dark:text-white">My Wishlist</h3>
            <p className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase mt-0.5">
              {wishlistedAds.length} saved {wishlistedAds.length === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 hover:bg-gray-200 dark:hover:bg-slate-800 p-1.5 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {wishlistedAds.length === 0 ? (
            <div className="text-center py-20 flex flex-col items-center justify-center space-y-3">
              <div className="text-4xl">❤️</div>
              <h4 className="font-extrabold text-sm text-slate-800 dark:text-slate-200">Your Wishlist is Empty</h4>
              <p className="text-[11px] text-gray-400 dark:text-slate-500 font-medium max-w-[200px] mx-auto leading-normal">
                Click the heart icons on listings to save them here for easy access later!
              </p>
            </div>
          ) : (
            wishlistedAds.map((ad) => (
              <div
                key={ad.id}
                onClick={() => {
                  onSelectAd(ad);
                  onClose();
                }}
                className="flex gap-3 bg-gray-50 dark:bg-slate-850 border border-gray-100 dark:border-slate-800 rounded-xl p-3 hover:bg-gray-100/50 dark:hover:bg-slate-800/50 transition-all cursor-pointer group relative"
              >
                {/* Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 dark:bg-slate-800 shrink-0">
                  <img
                    src={ad.imageUrl}
                    alt={ad.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1 pr-6">
                  <h4 className="text-[11px] font-bold text-slate-900 dark:text-white truncate leading-relaxed group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {ad.title}
                  </h4>
                  <span className="text-xs font-black text-blue-600 dark:text-blue-400 block">
                    ${ad.price.toLocaleString()}
                  </span>
                  <span className="text-[9px] text-gray-400 dark:text-slate-500 font-bold block uppercase tracking-wide">
                    {ad.category} • {ad.location}
                  </span>
                </div>

                {/* Remove button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Avoid selecting ad
                    onRemoveFromWishlist(ad.id);
                  }}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-500 hover:bg-white dark:hover:bg-slate-750 p-1.5 rounded-full shadow-3xs transition-colors cursor-pointer"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {wishlistedAds.length > 0 && (
          <div className="p-4 border-t border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-950">
            <button
              onClick={onClose}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3.5 px-4 rounded-xl shadow-md transition-all text-center cursor-pointer"
            >
              Back to Browsing
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
