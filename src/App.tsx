import { useState, useEffect } from "react";
import { INITIAL_ADS, INITIAL_CATEGORIES, CAMBODIA_LOCATIONS } from "./data";
import { Ad, AppNotification, Category } from "./types";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CategoryList from "./components/CategoryList";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";
import AdGrid from "./components/AdGrid";
import AdModal from "./components/AdModal";
import PostAdModal from "./components/PostAdModal";
import AuthModal from "./components/AuthModal";
import WishlistModal from "./components/WishlistModal";
import { Sparkles, MapPin, Search, Grid, HelpCircle, ArrowRight, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  // --- Persistent State & Initialization ---
  const [ads, setAds] = useState<Ad[]>(() => {
    const saved = localStorage.getItem("marketplace_ads");
    return saved ? JSON.parse(saved) : INITIAL_ADS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem("marketplace_categories");
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("marketplace_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: "notif-1",
      title: "Welcome to MarketPlace! 🚀",
      message: "Start discovering great local deals near you or sell your unused stuff in seconds!",
      time: "Just now",
      read: false,
    },
    {
      id: "notif-2",
      title: "New vehicles posted! 🚗",
      message: "Check out the latest cars, SUVs, and motorcycles listed in Phnom Penh.",
      time: "2 hours ago",
      read: false,
    },
  ]);

  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    const saved = localStorage.getItem("marketplace_user");
    return saved ? JSON.parse(saved) : null;
  });

  // --- Filtering & Sorting States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 40000 });
  const [activeTab, setActiveTab] = useState<"All" | "Popular" | "Recent">("All");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("marketplace_theme");
    return saved ? saved === "dark" : false;
  });

  // --- Modal Visibilities ---
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);
  const [postAdOpen, setPostAdOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  // --- Pagination / Loading more ---
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // Sync to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem("marketplace_ads", JSON.stringify(ads));
  }, [ads]);

  useEffect(() => {
    localStorage.setItem("marketplace_categories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("marketplace_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("marketplace_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("marketplace_user");
    }
  }, [currentUser]);

  // Sync dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("marketplace_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("marketplace_theme", "light");
    }
  }, [darkMode]);

  // --- Core Handlers ---
  const handleToggleWishlist = (adId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(adId);
      if (exists) {
        // Send a temporary browser log/toast effect
        return prev.filter((id) => id !== adId);
      } else {
        // Add new notification
        const ad = ads.find((a) => a.id === adId);
        if (ad) {
          setNotifications((prevNotif) => [
            {
              id: `notif-${Date.now()}`,
              title: "Added to Wishlist ❤️",
              message: `"${ad.title}" has been saved to your Wishlist drawer.`,
              time: "Just now",
              read: false,
            },
            ...prevNotif,
          ]);
        }
        return [...prev, adId];
      }
    });
  };

  const handlePostNewAd = (newAdData: Omit<Ad, "id" | "timeAgo" | "timestamp" | "views" | "isPopular">) => {
    const newId = `ad-${Date.now()}`;
    const newAd: Ad = {
      ...newAdData,
      id: newId,
      timeAgo: "Just now",
      timestamp: Date.now(),
      views: 12,
      isPopular: false,
    };

    // Update ads
    setAds((prev) => [newAd, ...prev]);

    // Update category counts
    setCategories((prevCat) =>
      prevCat.map((cat) => {
        if (cat.name === newAd.category) {
          return { ...cat, count: cat.count + 1 };
        }
        return cat;
      })
    );

    // Create Notification
    setNotifications((prevNotif) => [
      {
        id: `notif-${Date.now()}`,
        title: "Listing Published! 🎉",
        message: `Your item "${newAd.title}" was successfully posted in ${newAd.category}.`,
        time: "Just now",
        read: false,
      },
      ...prevNotif,
    ]);

    // Scroll down to featured ads section smoothly
    setTimeout(() => {
      const el = document.getElementById("featured-ads-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 500);
  };

  const handleLoginSuccess = (user: { name: string; email: string }) => {
    setCurrentUser(user);
    setNotifications((prevNotif) => [
      {
        id: `notif-${Date.now()}`,
        title: "Login Successful! 👋",
        message: `Welcome to MarketPlace, ${user.name}! You are now ready to buy, sell, and wishlist.`,
        time: "Just now",
        read: false,
      },
      ...prevNotif,
    ]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setNotifications((prevNotif) => [
      {
        id: `notif-${Date.now()}`,
        title: "Signed Out",
        message: "You have signed out of your account successfully.",
        time: "Just now",
        read: false,
      },
      ...prevNotif,
    ]);
  };

  const handleLoadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      // Append some realistic extra ads
      const extraAds: Ad[] = [
        {
          id: `extra-1`,
          title: "Premium Luxury Gold Watch",
          price: 2450,
          location: "Phnom Penh",
          category: "Fashion",
          imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800&h=600",
          timeAgo: "1 day ago",
          timestamp: Date.now() - 24 * 60 * 60 * 1000,
          isPopular: true,
          views: 1205,
          condition: "New",
          description: "Stunning brand new luxury custom watch. 18K yellow gold casing, anti-scratch sapphire crystal glass, 5ATM water resistance. Absolute premium choice for watch enthusiasts.",
          postedBy: {
            name: "Lux Watch KH",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
            verified: true,
            phone: "+855 77 555 999",
          },
        },
        {
          id: `extra-2`,
          title: "Mechanical Wireless Keyboard",
          price: 135,
          location: "Siem Reap",
          category: "Electronics",
          imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=800&h=600",
          timeAgo: "2 days ago",
          timestamp: Date.now() - 48 * 60 * 60 * 1000,
          isPopular: false,
          views: 231,
          condition: "Like New",
          description: "Hot-swappable tri-mode mechanical keyboard (Bluetooth, 2.4GHz Wireless, and Wired Type-C). Outfitted with cherry brown tactile switches, sound dampening foam, and full customized RGB.",
          postedBy: {
            name: "Dara Kong",
            avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150",
            verified: true,
            phone: "+855 77 123 987",
          },
        },
      ];

      setAds((prev) => {
        // Prevent duplicate loads
        if (prev.some((a) => a.id === "extra-1")) return prev;
        return [...prev, ...extraAds];
      });

      setHasMore(false); // No more mock pages left
      setLoadingMore(false);
    }, 1000);
  };

  // --- Filtering & Sorting Logic ---
  const filteredAds = ads
    .filter((ad) => {
      // 1. Search Query Match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const titleMatch = ad.title.toLowerCase().includes(query);
        const descMatch = ad.description?.toLowerCase().includes(query);
        const catMatch = ad.category.toLowerCase().includes(query);
        if (!titleMatch && !descMatch && !catMatch) return false;
      }

      // 2. Category Match
      if (selectedCategory !== "All") {
        if (ad.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          // Fallback check for mobile phones vs mobiles
          if (selectedCategory === "Mobile Phones" && ad.category === "Mobile Phones") return true;
          return false;
        }
      }

      // 3. Location Match
      if (selectedLocation !== "All") {
        if (ad.location.toLowerCase() !== selectedLocation.toLowerCase()) return false;
      }

      // 4. Price Match
      if (ad.price < priceRange.min || ad.price > priceRange.max) return false;

      return true;
    })
    .sort((a, b) => {
      // Sort based on active tab
      if (activeTab === "Popular") {
        return b.views - a.views;
      } else if (activeTab === "Recent") {
        return b.timestamp - a.timestamp;
      }
      return 0; // Standard layout order (initial mock list order)
    });

  // Get active wishlisted items
  const wishlistedAds = ads.filter((a) => wishlist.includes(a.id));

  // Extracted unique categories names for dropdowns
  const categoryNames = ["Vehicles", "Property", "Electronics", "Mobile Phones", "Home & Garden", "Fashion", "Jobs", "Services", "Pets"];

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors duration-200">
      
      {/* Header component */}
      <Header
        wishlist={wishlist}
        notifications={notifications}
        setNotifications={setNotifications}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categoryNames}
        onOpenPostAd={() => setPostAdOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenWishlist={() => setWishlistOpen(true)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      {/* Categories Horizontal bar */}
      <CategoryList
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Main Screen Layout Container */}
      <main className="flex-1 w-full py-6 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Hero Section */}
        <Hero
          onOpenPostAd={() => setPostAdOpen(true)}
          onExploreAds={() => {
            const el = document.getElementById("featured-ads-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        />

        {/* Info panel when filter active */}
        {(selectedCategory !== "All" || selectedLocation !== "All" || searchQuery || priceRange.min > 0 || priceRange.max < 40000) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50 rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3 transition-colors duration-200"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg">
                <Search className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Active Filters Applied</h4>
                <p className="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                  Found {filteredAds.length} matching listings
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              {selectedCategory !== "All" && (
                <span className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                  Category: <b className="text-blue-600 dark:text-blue-400 font-black">{selectedCategory}</b>
                </span>
              )}
              {selectedLocation !== "All" && (
                <span className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                  Location: <b className="text-blue-600 dark:text-blue-400 font-black">{selectedLocation}</b>
                </span>
              )}
              {searchQuery && (
                <span className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                  Query: <b className="text-blue-600 dark:text-blue-400 font-black">"{searchQuery}"</b>
                </span>
              )}
              {(priceRange.min > 0 || priceRange.max < 40000) && (
                <span className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                  Price: <b className="text-blue-600 dark:text-blue-400 font-black">${priceRange.min} - ${priceRange.max}</b>
                </span>
              )}

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedLocation("All");
                  setSearchQuery("");
                  setPriceRange({ min: 0, max: 40000 });
                }}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline ml-2 cursor-pointer"
              >
                Clear All
              </button>
            </div>
          </motion.div>
        )}

        {/* 3-Column Core Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Sidebar (Filters, Ads Store, Location) */}
          <div className="md:col-span-4 lg:col-span-3 space-y-6 lg:sticky lg:top-24">
            <LeftSidebar
              locations={CAMBODIA_LOCATIONS}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
            />
          </div>

          {/* Middle Content Column (Featured Ads Grid) */}
          <div id="featured-ads-section" className="md:col-span-8 lg:col-span-6 space-y-6">
            <AdGrid
              ads={filteredAds}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onSelectAd={(ad) => setSelectedAd(ad)}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onLoadMore={handleLoadMore}
              hasMore={hasMore}
            />
            
            {loadingMore && (
              <div className="w-full text-center py-6">
                <span className="text-xs text-blue-600 font-bold animate-pulse flex items-center justify-center gap-1.5">
                  🔄 Loading extra products...
                </span>
              </div>
            )}
          </div>

          {/* Right Sidebar (Popular list, Promo banner, Why Choose Us) */}
          <div className="md:col-span-12 lg:col-span-3 space-y-6 lg:sticky lg:top-24">
            <RightSidebar
              onSelectCategory={setSelectedCategory}
              selectedCategory={selectedCategory}
            />
          </div>

        </div>

      </main>

      {/* Footer copyright */}
      <footer className="w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 py-6 px-4 mt-16 text-center text-xs text-gray-400 dark:text-slate-500 font-bold transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 MarketPlace Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Site Map</a>
          </div>
        </div>
      </footer>

      {/* --- MODALS & DRAWERS --- */}
      
      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedAd && (
          <AdModal
            ad={selectedAd}
            onClose={() => setSelectedAd(null)}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}
      </AnimatePresence>

      {/* Post Ad Modal */}
      <AnimatePresence>
        {postAdOpen && (
          <PostAdModal
            isOpen={postAdOpen}
            onClose={() => setPostAdOpen(false)}
            categories={categoryNames}
            locations={CAMBODIA_LOCATIONS}
            onSubmitAd={handlePostNewAd}
            currentUser={currentUser}
          />
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {authOpen && (
          <AuthModal
            isOpen={authOpen}
            onClose={() => setAuthOpen(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
      </AnimatePresence>

      {/* Wishlist Sliding Sidebar Drawer */}
      <AnimatePresence>
        {wishlistOpen && (
          <WishlistModal
            isOpen={wishlistOpen}
            onClose={() => setWishlistOpen(false)}
            wishlistedAds={wishlistedAds}
            onRemoveFromWishlist={handleToggleWishlist}
            onSelectAd={(ad) => setSelectedAd(ad)}
          />
        )}
      </AnimatePresence>

      {/* Floating Action Button for Mobile Ad Posting */}
      <div className="fixed bottom-6 right-6 z-30 md:hidden">
        <button
          onClick={() => setPostAdOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:bg-blue-700 active:scale-95 hover:scale-105 transition-all"
          title="Post an Ad"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

    </div>
  );
}
