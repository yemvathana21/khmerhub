import React, { useState } from "react";
import { X, Upload, CheckCircle2, ChevronDown, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Ad } from "../types";

interface PostAdModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: string[];
  locations: string[];
  onSubmitAd: (newAd: Omit<Ad, "id" | "timeAgo" | "timestamp" | "views" | "isPopular">) => void;
  currentUser: { name: string; email: string } | null;
}

// Preset mock images matching categories so posted ads look authentic
const PRESET_IMAGES = [
  { id: "car", name: "Red Sports Car", url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800&h=600" },
  { id: "phone", name: "Modern Smartphone", url: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=800&h=600" },
  { id: "laptop", name: "Notebook Computer", url: "https://images.unsplash.com/photo-1496181130204-7552cc1524e2?auto=format&fit=crop&q=80&w=800&h=600" },
  { id: "sofa", name: "Comfy Lounge Chair", url: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800&h=600" },
  { id: "watch", name: "Luxury Wristwatch", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800&h=600" },
  { id: "house", name: "Suburban Residence", url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800&h=600" },
];

export default function PostAdModal({
  isOpen,
  onClose,
  categories,
  locations,
  onSubmitAd,
  currentUser,
}: PostAdModalProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [pricePeriod, setPricePeriod] = useState(""); // empty, "month", "day"
  const [location, setLocation] = useState("");
  const [condition, setCondition] = useState<"New" | "Like New" | "Used" | "Fair">("New");
  const [description, setDescription] = useState("");
  const [customImageUrl, setCustomImageUrl] = useState("");
  const [selectedPresetId, setSelectedPresetId] = useState("phone");
  const [phone, setPhone] = useState("+855 ");
  const [dragActive, setDragActive] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title || !category || !price || !location) {
      setError("Please fill in all required fields.");
      return;
    }

    // Determine final image URL
    let imageUrl = PRESET_IMAGES.find((p) => p.id === selectedPresetId)?.url || PRESET_IMAGES[1].url;
    if (customImageUrl.trim().startsWith("http")) {
      imageUrl = customImageUrl.trim();
    }

    const adPrice = parseFloat(price);

    onSubmitAd({
      title,
      price: adPrice,
      pricePeriod: pricePeriod || undefined,
      location,
      category,
      imageUrl,
      condition,
      description,
      postedBy: {
        name: currentUser?.name || "Guest User",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
        verified: true,
        phone: phone.trim(),
      },
    });

    setSuccess(true);
    setTimeout(() => {
      // Reset
      setTitle("");
      setCategory("");
      setPrice("");
      setPricePeriod("");
      setLocation("");
      setCondition("New");
      setDescription("");
      setCustomImageUrl("");
      setPhone("+855 ");
      setSuccess(false);
      onClose();
    }, 2000);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError(null);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Simulate file upload by choosing a cool preset at random
      const randomPreset = PRESET_IMAGES[Math.floor(Math.random() * PRESET_IMAGES.length)];
      setSelectedPresetId(randomPreset.id);
      setError(`Success! Received file "${e.dataTransfer.files[0].name}". Assigined cover preset.`);
    }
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
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 flex flex-col relative z-10 my-8 max-h-[90vh] transition-colors duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800 p-1.5 rounded-full transition-colors cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-12 text-center flex flex-col items-center justify-center space-y-4 min-h-[400px]"
            >
              <div className="w-16 h-16 bg-green-50 dark:bg-green-950/30 text-green-500 rounded-full flex items-center justify-center text-4xl shadow-sm animate-bounce">
                🎉
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Advertisement Posted!</h3>
              <p className="text-xs text-gray-400 dark:text-slate-400 max-w-xs font-semibold leading-relaxed">
                Your listing has been compiled and posted on the marketplace dashboard in real-time. Redirecting you...
              </p>
            </motion.div>
          ) : (
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              <div className="mb-6">
                <h3 className="text-lg font-black text-slate-950 dark:text-white">Post Your Advertisement</h3>
                <p className="text-xs text-gray-400 dark:text-slate-500 font-semibold mt-1">
                  Fill out the information below to make your listing live.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className={`p-3.5 rounded-xl text-xs font-semibold border ${
                    error.startsWith("Success")
                      ? "bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 border-green-100 dark:border-green-900/50"
                      : "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-100 dark:border-red-900/50"
                  }`}>
                    {error.startsWith("Success") ? "✅ " : "⚠️ "} {error}
                  </div>
                )}

                {/* Grid inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Title */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                      Ad Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Toyota RAV4 Limited Edition"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-100"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-700 dark:text-slate-200 cursor-pointer appearance-none"
                      >
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                          <option key={c} value={c} className="dark:bg-slate-900">
                            {c}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                      Price ($) <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        required
                        placeholder="e.g. 1500"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="flex-1 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-bold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-100"
                      />
                      <select
                        value={pricePeriod}
                        onChange={(e) => setPricePeriod(e.target.value)}
                        className="bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-700 dark:text-slate-200 cursor-pointer"
                      >
                        <option value="" className="dark:bg-slate-900">Total Price</option>
                        <option value="month" className="dark:bg-slate-900">/ month</option>
                        <option value="day" className="dark:bg-slate-900">/ day</option>
                      </select>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                      Location <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-gray-700 dark:text-slate-200 cursor-pointer appearance-none"
                      >
                        <option value="">Select Location</option>
                        {locations.map((loc) => (
                          <option key={loc} value={loc} className="dark:bg-slate-900">
                            {loc}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                        ▼
                      </div>
                    </div>
                  </div>

                  {/* Condition */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                      Condition
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {(["New", "Like New", "Used", "Fair"] as const).map((cond) => (
                        <button
                          type="button"
                          key={cond}
                          onClick={() => setCondition(cond)}
                          className={`py-2 px-1 rounded-xl border text-[10px] font-black tracking-tight transition-all cursor-pointer text-center ${
                            condition === cond
                              ? "bg-blue-600 border-blue-600 text-white"
                              : "bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-500 dark:text-slate-400 hover:border-gray-300 dark:hover:border-slate-600"
                          }`}
                        >
                          {cond}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                      Contact Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="+855 12 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-semibold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide">
                    Ad Description
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide details about specs, features, condition, reason for selling..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs font-medium focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-100 resize-none"
                  />
                </div>

                {/* Cover Photo */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-900 dark:text-slate-200 uppercase tracking-wide block">
                    Choose Cover Photo
                  </label>
                  
                  {/* Preset Photos */}
                  <div className="grid grid-cols-6 gap-2">
                    {PRESET_IMAGES.map((preset) => (
                      <button
                        type="button"
                        key={preset.id}
                        onClick={() => {
                          setSelectedPresetId(preset.id);
                          setCustomImageUrl("");
                        }}
                        className={`aspect-square rounded-lg border-2 overflow-hidden relative transition-all group cursor-pointer ${
                          selectedPresetId === preset.id && !customImageUrl
                            ? "border-blue-600 ring-2 ring-blue-600/10 scale-95"
                            : "border-transparent opacity-80 hover:opacity-100"
                        }`}
                        title={preset.name}
                      >
                        <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all" />
                      </button>
                    ))}
                  </div>

                  <span className="text-[10px] font-bold text-gray-400 dark:text-slate-500 block text-center uppercase my-1">OR</span>

                  {/* Drag and Drop simulate */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-4 text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                      dragActive
                        ? "border-blue-500 bg-blue-50/50 dark:bg-blue-950/25"
                        : "border-gray-200 dark:border-slate-700 hover:border-gray-300 dark:hover:border-slate-600"
                    }`}
                  >
                    <Upload className="w-5 h-5 text-gray-400 dark:text-slate-500" />
                    <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">Drag & drop high-res image here</span>
                    <span className="text-[9px] text-gray-400 dark:text-slate-500 font-medium">Supports JPG, PNG, WEBP</span>
                  </div>

                  {/* Custom URL */}
                  <input
                    type="url"
                    placeholder="Alternatively, paste any valid image URL here..."
                    value={customImageUrl}
                    onChange={(e) => {
                      setCustomImageUrl(e.target.value);
                      setSelectedPresetId("");
                    }}
                    className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-[11px] font-semibold focus:outline-hidden focus:border-blue-500 dark:focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-100"
                  />
                </div>

                {/* Form Submit */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-4 px-4 rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  Post Ad Now
                </button>
              </form>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
