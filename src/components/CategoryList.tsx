import {
  Car,
  Building,
  Monitor,
  Smartphone,
  ShoppingBag,
  Shirt,
  Briefcase,
  Tag,
  PawPrint,
  Grid
} from "lucide-react";
import { Category } from "../types";

const iconMap: Record<string, any> = {
  Car,
  Building,
  Monitor,
  Smartphone,
  ShoppingBag,
  Shirt,
  Briefcase,
  Tag,
  PawPrint,
  Grid
};

interface CategoryListProps {
  categories: Category[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export default function CategoryList({
  categories,
  selectedCategory,
  setSelectedCategory,
}: CategoryListProps) {
  return (
    <div className="w-full bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 py-4 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto scrollbar-none gap-4 md:gap-8 py-1">
        {categories.map((cat) => {
          const IconComponent = iconMap[cat.iconName] || Grid;
          const isActive = selectedCategory === cat.name;

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(isActive ? "All" : cat.name)}
              className={`flex flex-col items-center gap-2 group min-w-[70px] cursor-pointer transition-all ${
                isActive ? "text-blue-600 dark:text-blue-400 scale-105" : "text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              <div
                className={`p-3 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 ring-2 ring-blue-500/10"
                    : "bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-slate-700 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                }`}
              >
                <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className={`text-[11px] font-semibold whitespace-nowrap tracking-tight transition-colors duration-200 ${
                isActive ? "text-blue-700 dark:text-blue-400 font-bold" : "text-gray-600 dark:text-slate-300"
              }`}>
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
