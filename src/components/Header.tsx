import React, { useState } from "react";
import {
  Search,
  Heart,
  Bell,
  Plus,
  ChevronDown,
  LogOut,
  User,
  ShoppingBag,
  Check,
  Smartphone,
  Sun,
  Moon
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Ad, AppNotification } from "../types";

interface HeaderProps {
  wishlist: string[];
  notifications: AppNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<AppNotification[]>>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  categories: string[];
  onOpenPostAd: () => void;
  onOpenAuth: () => void;
  currentUser: { name: string; email: string } | null;
  onLogout: () => void;
  onOpenWishlist: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({
  wishlist,
  notifications,
  setNotifications,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  onOpenPostAd,
  onOpenAuth,
  currentUser,
  onLogout,
  onOpenWishlist,
  darkMode,
  onToggleDarkMode,
}: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState("English");
  const [currOpen, setCurrOpen] = useState(false);
  const [currency, setCurrency] = useState("USD");
  const [notifOpen, setNotifOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="w-full bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 sticky top-0 z-40 shadow-xs transition-colors duration-200">
      {/* Top minibar - hidden on mobile */}
      <div className="hidden md:block w-full bg-gray-50 dark:bg-slate-950 border-b border-gray-100 dark:border-slate-900 py-2 px-4 sm:px-6 lg:px-8 text-xs text-gray-500 dark:text-slate-400 font-medium transition-colors duration-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5" /> Download App
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-blue-600 transition-colors">Help</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-4 relative">
            {/* Dark Mode Toggle Button */}
            <button
              onClick={onToggleDarkMode}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5 cursor-pointer p-1 rounded-lg text-gray-500 dark:text-gray-400 font-medium"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-500 animate-pulse" />
              ) : (
                <Moon className="w-4 h-4 text-blue-600" />
              )}
              <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>

            <span className="text-gray-300">|</span>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="hover:text-blue-600 transition-colors flex items-center gap-1 cursor-pointer"
              >
                {lang} <ChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-1 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg shadow-lg py-1 w-28 z-50 text-gray-700 dark:text-slate-200"
                    >
                      {["English", "Khmer", "Chinese"].map((l) => (
                        <button
                          key={l}
                          onClick={() => {
                            setLang(l);
                            setLangOpen(false);
                          }}
                          className="w-full text-left px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-slate-700 flex justify-between items-center cursor-pointer text-xs"
                        >
                          {l}
                          {lang === l && <Check className="w-3.5 h-3.5 text-blue-600" />}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <span className="text-gray-300">|</span>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setCurrOpen(!currOpen)}
                className="hover:text-blue-600 transition-colors flex items-center gap-1 cursor-pointer"
              >
                {currency} <ChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {currOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setCurrOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-1 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-lg shadow-lg py-1 w-24 z-50 text-gray-700 dark:text-slate-200"
                    >
                      {["USD", "KHR", "EUR"].map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            setCurrency(c);
                            setCurrOpen(false);
                          }}
                          className="w-full text-left px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-slate-700/50 flex justify-between items-center cursor-pointer text-xs"
                        >
                          {c}
                          {currency === c && <Check className="w-3.5 h-3.5 text-blue-600" />}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <span className="text-gray-300">|</span>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="hover:text-blue-600 transition-colors flex items-center gap-1.5 cursor-pointer"
              title="View Wishlist"
            >
              <Heart className={`w-4 h-4 ${wishlist.length > 0 ? "fill-red-500 text-red-500" : ""}`} />
              <span>{wishlist.length}</span>
            </button>

            <span className="text-gray-300">|</span>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="hover:text-blue-600 transition-colors flex items-center gap-1 cursor-pointer relative"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>
              <AnimatePresence>
                {notifOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-2 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl shadow-xl w-80 z-50 text-gray-700 dark:text-slate-200 overflow-hidden"
                    >
                      <div className="px-4 py-3 bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                        <span className="font-semibold text-sm">Notifications</span>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-[11px] text-blue-600 hover:underline cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-gray-400 text-xs">
                            No notifications yet
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <div
                              key={n.id}
                              className={`p-3 border-b border-gray-50 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors flex flex-col gap-0.5 ${
                                !n.read ? "bg-blue-50/40 dark:bg-blue-950/20" : ""
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <span className="font-medium text-xs text-gray-900 dark:text-white">{n.title}</span>
                                <span className="text-[10px] text-gray-400 dark:text-gray-400">{n.time}</span>
                              </div>
                              <p className="text-xs text-gray-500 dark:text-slate-300 line-clamp-2">{n.message}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <span className="text-gray-300">|</span>

            {/* Auth Area */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="text-gray-700 dark:text-slate-200 font-medium flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  {currentUser.name}
                </span>
                <button
                  onClick={onLogout}
                  className="hover:text-red-500 transition-colors cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="hover:text-blue-600 transition-colors font-semibold flex items-center gap-1 cursor-pointer"
              >
                Login / Register
              </button>
            )}

            <button
              onClick={onOpenPostAd}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer ml-2"
            >
              <Plus className="w-3.5 h-3.5" /> Post Ad
            </button>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo and Mobile controls */}
        <div className="flex items-center justify-between w-full md:w-auto">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => {
            setSelectedCategory("All");
            setSearchQuery("");
            setLocalSearch("");
          }}>
            <div className="bg-blue-600 text-white p-2 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 fill-white/10" />
            </div>
            <span className="text-xl md:text-2xl font-extrabold text-blue-900 dark:text-blue-400 tracking-tight flex items-center">
              Market<span className="text-blue-600 dark:text-blue-500 font-bold">Place</span>
            </span>
          </div>

          {/* Mobile Quick Action Panel (visible on phone/tablet only) */}
          <div className="flex items-center gap-3.5 md:hidden">
            {/* Mobile Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="hover:text-blue-600 text-gray-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors flex items-center justify-center p-1.5 cursor-pointer"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-amber-500" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="hover:text-blue-600 text-gray-600 transition-colors flex items-center gap-1 cursor-pointer relative p-1.5"
              title="View Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? "fill-red-500 text-red-500" : ""}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="hover:text-blue-600 text-gray-600 transition-colors flex items-center cursor-pointer relative p-1.5"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>
              {/* Dropdown for mobile notifications */}
              <AnimatePresence>
                {notifOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-2 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl shadow-xl w-72 z-50 text-gray-700 dark:text-slate-200 overflow-hidden"
                    >
                      <div className="px-4 py-3 bg-gray-50 dark:bg-slate-900 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                        <span className="font-semibold text-xs text-gray-900 dark:text-slate-100">Notifications</span>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-[10px] text-blue-600 hover:underline cursor-pointer"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-gray-400 text-xs">
                            No notifications yet
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <div
                              key={n.id}
                              className={`p-3 border-b border-gray-50 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors flex flex-col gap-0.5 ${
                                !n.read ? "bg-blue-50/40 dark:bg-blue-950/20" : ""
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <span className="font-semibold text-[11px] text-gray-900 dark:text-white">{n.title}</span>
                                <span className="text-[9px] text-gray-400 dark:text-gray-400">{n.time}</span>
                              </div>
                              <p className="text-xs text-gray-500 dark:text-slate-300 line-clamp-2">{n.message}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Auth / User Area */}
            {currentUser ? (
              <div className="flex items-center gap-1.5">
                <span className="text-gray-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1 max-w-[80px] truncate">
                  <User className="w-4 h-4 text-blue-600 shrink-0" />
                  {currentUser.name.split(" ")[0]}
                </span>
                <button
                  onClick={onLogout}
                  className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer p-1"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="text-blue-600 hover:text-blue-700 font-extrabold text-xs flex items-center gap-1 cursor-pointer bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100"
              >
                Login
              </button>
            )}
          </div>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearchSubmit} className="flex-1 w-full max-w-2xl flex items-center bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all">
          <div className="relative">
            <button
              type="button"
              onClick={() => setCatOpen(!catOpen)}
              className="h-full px-3 py-3 text-[11px] font-bold text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-1 border-r border-gray-200 dark:border-slate-700 cursor-pointer bg-white dark:bg-slate-900 max-w-[105px] sm:max-w-none truncate"
            >
              <span className="truncate">{selectedCategory === "All" ? "All" : selectedCategory}</span>
              <ChevronDown className="w-3 h-3 text-gray-400 shrink-0" />
            </button>
            <AnimatePresence>
              {catOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setCatOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute left-0 mt-1.5 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-xl shadow-lg py-1 w-44 z-50 text-gray-700 dark:text-slate-200"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory("All");
                        setCatOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-slate-700 text-xs font-medium"
                    >
                      All Categories
                    </button>
                    {categories.map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => {
                          setSelectedCategory(c);
                          setCatOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-slate-700 text-xs font-medium"
                      >
                        {c}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <div className="flex-1 flex items-center relative">
            <input
              type="text"
              placeholder="What are you looking for?"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full px-4 py-3 text-xs bg-transparent border-0 outline-hidden text-gray-700 dark:text-slate-100 focus:ring-0 placeholder:text-gray-400"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch("");
                  setSearchQuery("");
                }}
                className="absolute right-3 text-gray-400 hover:text-gray-600 cursor-pointer text-xs"
              >
                Clear
              </button>
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 h-full flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
}
