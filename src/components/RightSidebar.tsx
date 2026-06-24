import React, { useState } from "react";
import {
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Headphones,
  Car,
  Building,
  Monitor,
  Smartphone,
  Briefcase,
  ChevronRight,
  Rocket,
  CheckCircle,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface RightSidebarProps {
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
}

export default function RightSidebar({ onSelectCategory, selectedCategory }: RightSidebarProps) {
  const [promoteOpen, setPromoteOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [promoSuccess, setPromoSuccess] = useState(false);

  const categories = [
    { name: "Vehicles", icon: Car, count: "12,540" },
    { name: "Property", icon: Building, count: "8,745" },
    { name: "Electronics", icon: Monitor, count: "15,210" },
    { name: "Mobile Phones", icon: Smartphone, count: "18,320" },
    { name: "Jobs", icon: Briefcase, count: "2,450" },
  ];

  const handlePromoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoSuccess(true);
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-6">
      {/* Popular Categories */}
      <div id="popular-categories-card" className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs transition-colors duration-200">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">Popular Categories</h3>
        <div className="space-y-1">
          {categories.map((cat, idx) => {
            const CatIcon = cat.icon;
            const isSelected = selectedCategory === cat.name;

            return (
              <button
                key={idx}
                onClick={() => onSelectCategory(cat.name)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl transition-all cursor-pointer text-left group ${
                  isSelected
                    ? "bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 font-bold"
                    : "hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-300"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg transition-colors ${
                    isSelected
                      ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
                      : "bg-gray-50 dark:bg-slate-850 text-gray-400 dark:text-slate-500 group-hover:bg-blue-50 dark:group-hover:bg-slate-700 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                  }`}>
                    <CatIcon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold">{cat.name}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-slate-500 font-bold">
                  <span>{cat.count} ads</span>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-300 dark:text-slate-600 group-hover:text-blue-500 transition-colors" />
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onSelectCategory("All")}
          className="w-full text-center text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors mt-4 block cursor-pointer"
        >
          View All Categories
        </button>
      </div>

      {/* Promote Your Ad */}
      <div
        id="promote-ad-banner"
        className="relative bg-orange-500 rounded-2xl p-5 text-white overflow-hidden shadow-md flex justify-between items-center group cursor-pointer"
        onClick={() => setPromoteOpen(true)}
      >
        {/* Background glowing gradients */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/40 rounded-full blur-2xl -z-1" />
        
        <div className="space-y-3 z-10 max-w-[65%]">
          <div className="space-y-1">
            <h4 className="text-sm font-black tracking-tight leading-snug">Promote Your Ad</h4>
            <p className="text-[11px] text-orange-50 font-medium">Get more visibility and sell faster!</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setPromoteOpen(true);
            }}
            className="bg-white hover:bg-orange-50 text-orange-600 font-black text-[10px] px-3.5 py-2 rounded-lg shadow-xs hover:shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            Promote Now
          </button>
        </div>

        {/* Animated Rocket Visual */}
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [12, 16, 12]
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: "easeInOut"
          }}
          className="w-24 h-24 flex items-center justify-center text-5xl z-10 select-none drop-shadow-xl"
        >
          🚀
        </motion.div>
      </div>

      {/* Why Choose Us? */}
      <div id="why-choose-us-card" className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs transition-colors duration-200">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-5">Why Choose Us?</h3>
        
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 p-2 h-fit rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">100% Free to Use</h4>
              <p className="text-[10px] text-gray-400 dark:text-slate-400 font-medium leading-normal">No hidden charges or percentage cuts from your successful sales.</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 p-2 h-fit rounded-lg">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Trusted Community</h4>
              <p className="text-[10px] text-gray-400 dark:text-slate-400 font-medium leading-normal">We verify our buyers and sellers profiles to maintain secure networking.</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 p-2 h-fit rounded-lg">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Secure Payments</h4>
              <p className="text-[10px] text-gray-400 dark:text-slate-400 font-medium leading-normal">Integrated escrow ideas and safe hand-over guidelines for users.</p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 p-2 h-fit rounded-lg">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">24/7 Support</h4>
              <p className="text-[10px] text-gray-400 dark:text-slate-400 font-medium leading-normal">Dedicated support coordinators available at any time to troubleshoot.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Promotion Modal */}
      <AnimatePresence>
        {promoteOpen && (
          <div className="fixed inset-0 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 flex flex-col relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setPromoteOpen(false);
                  setPromoSuccess(false);
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 p-1.5 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8 space-y-6">
                {promoSuccess ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center text-4xl mx-auto shadow-sm animate-bounce">
                      ✓
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Promotion Activated!</h3>
                    <p className="text-xs text-gray-500 dark:text-slate-400 max-w-sm mx-auto font-medium">
                      Your request for the <span className="font-bold text-orange-500">"{selectedPlan?.toUpperCase()}"</span> boost plan has been received. Our team is pushing your listing to the top right now!
                    </p>
                    <button
                      onClick={() => {
                        setPromoteOpen(false);
                        setPromoSuccess(false);
                        setSelectedPlan(null);
                      }}
                      className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl cursor-pointer shadow-md transition-all"
                    >
                      Back to Marketplace
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="text-center space-y-2">
                      <div className="w-14 h-14 bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center text-3xl mx-auto shadow-sm animate-bounce">
                        🚀
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-950 dark:text-white">Promote Your Listing</h3>
                      <p className="text-xs text-gray-500 dark:text-slate-400 max-w-sm mx-auto font-medium">
                        Boost your item to the top of the category and main page. Get up to 10x more inquiries!
                      </p>
                    </div>

                    <form onSubmit={handlePromoteSubmit} className="space-y-4">
                      {/* Promo Plans */}
                      <div className="space-y-2.5">
                        {[
                          { id: "basic", title: "⚡ Standard Boost", price: "$5", desc: "Top of search for 3 days", color: "from-blue-500 to-indigo-600" },
                          { id: "premium", title: "🔥 Hot Deal Premium", price: "$12", desc: "Category pin + daily notification push for 7 days", color: "from-amber-500 to-orange-600" },
                          { id: "vip", title: "👑 Ultimate VIP Gold", price: "$29", desc: "Main hero banner slide spot + unlimited top-pins for 14 days", color: "from-yellow-500 to-amber-600" },
                        ].map((plan) => (
                          <div
                            key={plan.id}
                            onClick={() => setSelectedPlan(plan.id)}
                            className={`border rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-all ${
                              selectedPlan === plan.id
                                ? "border-orange-500 bg-orange-50/40 dark:bg-orange-950/20 ring-1 ring-orange-500"
                                : "border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-white dark:bg-slate-850"
                            }`}
                          >
                            <div className="space-y-1 text-left">
                              <span className="font-bold text-xs text-slate-900 dark:text-slate-100 block">{plan.title}</span>
                              <p className="text-[10px] text-gray-400 dark:text-slate-400 font-medium">{plan.desc}</p>
                            </div>
                            <div className="text-right">
                              <span className="font-extrabold text-sm text-orange-600 dark:text-orange-400">{plan.price}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Payment Details Mock */}
                      {selectedPlan && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="border border-dashed border-gray-200 dark:border-slate-700 rounded-xl p-4 bg-gray-50 dark:bg-slate-950 space-y-2"
                        >
                          <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wide block">Mock Payment Information</span>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              required
                              placeholder="Cardholder Name"
                              className="w-full bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs focus:outline-hidden text-slate-800 dark:text-slate-100"
                            />
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              required
                              placeholder="Card Number"
                              className="flex-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs focus:outline-hidden text-slate-800 dark:text-slate-100"
                            />
                            <input
                              type="text"
                              required
                              placeholder="CVC"
                              maxLength={3}
                              className="flex-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs focus:outline-hidden text-slate-800 dark:text-slate-100 text-center"
                            />
                          </div>
                        </motion.div>
                      )}

                      <button
                        type="submit"
                        disabled={!selectedPlan}
                        className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                          selectedPlan
                            ? "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/10 hover:scale-[1.02] active:scale-[0.98]"
                            : "bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-600 cursor-not-allowed"
                        }`}
                      >
                        Confirm & Boost Ad
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
