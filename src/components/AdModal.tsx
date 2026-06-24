import { useState } from "react";
import {
  X,
  MapPin,
  Clock,
  Eye,
  Phone,
  User,
  Heart,
  ShieldCheck,
  Check,
  Share2
} from "lucide-react";
import { motion } from "motion/react";
import { Ad } from "../types";

interface AdModalProps {
  ad: Ad | null;
  onClose: () => void;
  wishlist: string[];
  onToggleWishlist: (adId: string) => void;
}

export default function AdModal({ ad, onClose, wishlist, onToggleWishlist }: AdModalProps) {
  const [showPhone, setShowPhone] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!ad) return null;

  const isWishlisted = wishlist.includes(ad.id);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      {/* Background click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 flex flex-col md:flex-row relative z-10 my-8 max-h-[90vh] transition-colors duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-slate-900/60 hover:bg-slate-900 text-white p-2 rounded-full transition-colors cursor-pointer z-20 md:bg-gray-100 md:dark:bg-slate-800 md:text-gray-500 md:dark:text-slate-400 md:hover:bg-gray-200 md:dark:hover:bg-slate-750"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Side: Large Product Image */}
        <div className="w-full md:w-1/2 bg-gray-50 dark:bg-slate-950 relative min-h-[200px] sm:min-h-[250px] md:h-auto flex items-center justify-center overflow-hidden transition-colors duration-200 animate-fade-in">
          <img
            src={ad.imageUrl}
            alt={ad.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover md:absolute md:inset-0"
          />
          <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg tracking-wider shadow-sm">
            {ad.category}
          </div>
        </div>

        {/* Right Side: Details & Actions */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 flex flex-col justify-between md:overflow-y-auto md:max-h-[90vh]">
          <div className="space-y-5">
            {/* Metadata (Views, Condition) */}
            <div className="flex flex-wrap items-center gap-3">
              {ad.condition && (
                <span className="bg-slate-900 dark:bg-slate-950 text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider">
                  Condition: {ad.condition}
                </span>
              )}
              <span className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-slate-500 font-bold">
                <Eye className="w-3.5 h-3.5" /> {ad.views} views
              </span>
              <span className="flex items-center gap-1 text-[10px] text-gray-400 dark:text-slate-500 font-bold">
                <Clock className="w-3.5 h-3.5" /> Posted {ad.timeAgo}
              </span>
            </div>

            {/* Title & Price */}
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white leading-tight">
                {ad.title}
              </h2>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-blue-600 dark:text-blue-400">
                  ${ad.price.toLocaleString()}
                </span>
                {ad.pricePeriod && (
                  <span className="text-xs text-gray-400 dark:text-slate-500 font-bold">
                    /{ad.pricePeriod}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5 border-t border-gray-100 dark:border-slate-800 pt-4">
              <h4 className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                Description
              </h4>
              <p className="text-xs text-gray-500 dark:text-slate-400 font-medium leading-relaxed max-h-[140px] overflow-y-auto">
                {ad.description || "No description provided for this listing."}
              </p>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-slate-300 border-t border-gray-100 dark:border-slate-800 pt-4">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Located in {ad.location}, Cambodia</span>
            </div>

            {/* Seller Information */}
            <div className="bg-gray-50 dark:bg-slate-950 rounded-2xl p-4 flex items-center justify-between border border-gray-100/50 dark:border-slate-800/80 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                  {ad.postedBy?.avatar ? (
                    <img
                      src={ad.postedBy.avatar}
                      alt={ad.postedBy.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold text-sm">
                      {ad.postedBy?.name[0] || <User className="w-5 h-5" />}
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-xs text-slate-900 dark:text-slate-200">{ad.postedBy?.name || "Anonymous"}</span>
                    {ad.postedBy?.verified && (
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-500" title="Verified Seller" />
                    )}
                  </div>
                  <span className="text-[10px] text-gray-400 dark:text-slate-500 font-semibold">Registered Member</span>
                </div>
              </div>

              {ad.postedBy?.verified && (
                <span className="bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 text-[9px] font-bold px-2 py-1 rounded-md">
                  Verified
                </span>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 border-t border-gray-100 dark:border-slate-800 pt-5">
            {/* Show Phone / Contact */}
            <div>
              {showPhone ? (
                <button
                  onClick={() => {
                    if (ad.postedBy?.phone) {
                      navigator.clipboard.writeText(ad.postedBy.phone);
                      copiedPhone || setCopiedPhone(true);
                      setTimeout(() => setCopiedPhone(false), 2000);
                    }
                  }}
                  className="w-full bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 text-blue-700 dark:text-blue-300 font-bold text-xs py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-100 dark:hover:bg-blue-950/55 transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4 fill-blue-600/10" />
                  {copiedPhone ? "Copied Phone!" : (ad.postedBy?.phone || "+855 12 345 678")}
                </button>
              ) : (
                <button
                  onClick={() => setShowPhone(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xs hover:shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  Reveal Contact
                </button>
              )}
            </div>

            {/* Wishlist & Share row */}
            <div className="flex gap-2.5">
              <button
                onClick={() => onToggleWishlist(ad.id)}
                className={`flex-1 font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  isWishlisted
                    ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-100/50"
                    : "bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-750"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                {isWishlisted ? "Wishlisted" : "Add Wishlist"}
              </button>

              <button
                onClick={handleCopyLink}
                className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-750 p-3.5 rounded-xl transition-all cursor-pointer"
                title="Share Ad"
              >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
