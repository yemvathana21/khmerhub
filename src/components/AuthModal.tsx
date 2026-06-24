import React, { useState } from "react";
import { X, Mail, Lock, User, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; email: string }) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (activeTab === "register" && !name)) {
      alert("Please enter all required credentials.");
      return;
    }

    const userName = name.trim() || email.split("@")[0];

    setSuccess(true);
    setTimeout(() => {
      onLoginSuccess({
        name: userName,
        email: email.trim(),
      });
      setSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      {/* Background click */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border border-gray-100 flex flex-col relative z-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-10 text-center flex flex-col items-center justify-center space-y-4 min-h-[340px]"
            >
              <div className="w-14 h-14 bg-green-50 text-green-500 rounded-full flex items-center justify-center text-3xl shadow-sm animate-bounce">
                🎉
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {activeTab === "login" ? "Welcome Back!" : "Account Registered!"}
              </h3>
              <p className="text-xs text-gray-400 font-semibold max-w-xs leading-relaxed">
                You have successfully signed in to MarketPlace. Enjoy browsing and posting local deals!
              </p>
            </motion.div>
          ) : (
            <div className="p-6 sm:p-8">
              {/* Tabs */}
              <div className="flex border-b border-gray-100 mb-6 pb-2 justify-start gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className={`text-sm font-black pb-2 transition-all cursor-pointer relative ${
                    activeTab === "login" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Login
                  {activeTab === "login" && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("register")}
                  className={`text-sm font-black pb-2 transition-all cursor-pointer relative ${
                    activeTab === "register" ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
                  }`}
                >
                  Register
                  {activeTab === "register" && (
                    <motion.div
                      layoutId="activeTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    />
                  )}
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {activeTab === "register" && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 uppercase tracking-wide">
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sok Chea"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 focus:bg-white text-slate-800"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-900 uppercase tracking-wide">
                    Email Address
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. sochea@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-900 uppercase tracking-wide">
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3 pointer-events-none" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3.5 px-4 rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  {activeTab === "login" ? "Sign In" : "Create Account"}
                </button>
              </form>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
