@extends('layouts.app')

@section('content')
<div 
    x-data="{
        selectedCategory: 'All',
        selectedLocation: 'All',
        searchQuery: '',
        priceMin: 0,
        priceMax: 40000,
        tab: 'All',

        allAds: [], // Populated on mount

        init() {
            // Seed search data for quick Alpine filters/wishlist mapping
            this.allAds = @json($ads->items());
            // Inject to wishlist component state
            this.$nextTick(() => {
                const wishlistComp = document.querySelector('[x-data*=&quot;wishlistedItems&quot;]');
                if (wishlistComp) {
                    wishlistComp.__x.$data.allAds = this.allAds;
                }
            });
        },

        get activeFilterCount() {
            let count = 0;
            if (this.selectedCategory !== 'All') count++;
            if (this.selectedLocation !== 'All') count++;
            if (this.searchQuery !== '') count++;
            if (this.priceMin > 0 || this.priceMax < 40000) count++;
            return count;
        },

        resetFilters() {
            this.selectedCategory = 'All';
            this.selectedLocation = 'All';
            this.searchQuery = '';
            this.priceMin = 0;
            this.priceMax = 40000;
        },

        isMatched(ad) {
            if (this.selectedCategory !== 'All' && ad.category !== this.selectedCategory) return false;
            if (this.selectedLocation !== 'All' && ad.location !== this.selectedLocation) return false;
            if (this.priceMin > 0 && Number(ad.price) < this.priceMin) return false;
            if (this.priceMax < 40000 && Number(ad.price) > this.priceMax) return false;
            if (this.searchQuery !== '') {
                const q = this.searchQuery.toLowerCase();
                const titleMatch = ad.title.toLowerCase().includes(q);
                const descMatch = (ad.description || '').toLowerCase().includes(q);
                if (!titleMatch && !descMatch) return false;
            }
            return true;
        }
    }"
    class="space-y-8"
>

    <!-- Hero Section -->
    @include('components.hero')

    <!-- Hot Category Horizontal Ribbon -->
    <div class="space-y-3">
        <div class="flex items-center justify-between">
            <h3 class="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider">Browse Categories</h3>
            <span class="text-[10px] font-bold text-gray-400">Select to Filter</span>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            @php
                $categories = [
                    ['name' => 'Electronics', 'icon' => 'smartphone', 'count' => $categoriesCount['Electronics'] ?? 14],
                    ['name' => 'Vehicles', 'icon' => 'car', 'count' => $categoriesCount['Vehicles'] ?? 8],
                    ['name' => 'Property', 'icon' => 'home', 'count' => $categoriesCount['Property'] ?? 6],
                    ['name' => 'Jobs', 'icon' => 'briefcase', 'count' => $categoriesCount['Jobs'] ?? 4],
                    ['name' => 'Fashion', 'icon' => 'shirt', 'count' => $categoriesCount['Fashion'] ?? 12],
                    ['name' => 'Home Goods', 'icon' => 'sofa', 'count' => $categoriesCount['Home Goods'] ?? 19],
                ];
            @endphp
            @foreach($categories as $cat)
                <button 
                    @click="selectedCategory = (selectedCategory === '{{ $cat['name'] }}' ? 'All' : '{{ $cat['name'] }}')"
                    class="p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center gap-2 group"
                    :class="selectedCategory === '{{ $cat['name'] }}' ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-blue-900/40'"
                >
                    <div 
                        class="p-2.5 rounded-xl transition-colors"
                        :class="selectedCategory === '{{ $cat['name'] }}' ? 'bg-white/10 text-white' : 'bg-gray-50 dark:bg-slate-950 text-gray-600 dark:text-slate-400 group-hover:text-blue-600'"
                    >
                        <i data-lucide="{{ $cat['icon'] }}" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h4 class="text-xs font-bold leading-none" :class="selectedCategory === '{{ $cat['name'] }}' ? 'text-white' : 'text-slate-900 dark:text-white'">
                            {{ $cat['name'] }}
                        </h4>
                        <span class="text-[10px] font-semibold opacity-60" :class="selectedCategory === '{{ $cat['name'] }}' ? 'text-blue-100' : 'text-gray-400'">
                            {{ $cat['count'] }} Ads
                        </span>
                    </div>
                </button>
            @endforeach
        </div>
    </div>

    <!-- Active Filters Feedback Ribbon -->
    <div 
        x-show="activeFilterCount > 0"
        x-transition
        class="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50 rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3"
        style="display: none;"
    >
        <div class="flex items-center gap-2.5">
            <div class="p-2 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-lg">
                <i data-lucide="search" class="w-4 h-4"></i>
            </div>
            <div class="space-y-0.5">
                <h4 class="text-xs font-bold text-slate-900 dark:text-white">Active Filters Applied</h4>
                <p class="text-[10px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                    Found items matching your active presets
                </p>
            </div>
        </div>
        <div class="flex flex-wrap gap-2 items-center">
            <span x-show="selectedCategory !== 'All'" class="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                Category: <b class="text-blue-600 dark:text-blue-400 font-black" x-text="selectedCategory"></b>
            </span>
            <span x-show="selectedLocation !== 'All'" class="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                Location: <b class="text-blue-600 dark:text-blue-400 font-black" x-text="selectedLocation"></b>
            </span>
            <span x-show="searchQuery !== ''" class="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                Query: <b class="text-blue-600 dark:text-blue-400 font-black">"<span x-text="searchQuery"></span>"</b>
            </span>
            <span x-show="priceMin > 0 || priceMax < 40000" class="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-[10px] font-bold text-gray-600 dark:text-slate-300 px-3 py-1.5 rounded-full shadow-3xs flex items-center gap-1">
                Price: <b class="text-blue-600 dark:text-blue-400 font-black">$<span x-text="priceMin"></span> - $<span x-text="priceMax"></span></b>
            </span>
            <button @click="resetFilters()" class="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline ml-2 cursor-pointer">
                Clear All
            </button>
        </div>
    </div>

    <!-- 3-Column Core Grid Layout (Desktop: 3:6:3, Tablet/Mobile: Responsive stacking) -->
    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
        
        <!-- Column 1: Left Sidebar Filters -->
        <div class="md:col-span-4 lg:col-span-3 space-y-6 lg:sticky lg:top-24">
            
            <!-- Filter Options Card -->
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-sm font-bold text-slate-900 dark:text-white">Filter Presets</h3>
                    <button @click="resetFilters()" class="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">Reset</button>
                </div>

                <div class="space-y-4">
                    <!-- Search Input -->
                    <div class="space-y-1.5">
                        <label class="text-[10px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Search Keywords</label>
                        <div class="relative">
                            <input 
                                type="text" 
                                x-model="searchQuery"
                                placeholder="Type keywords..."
                                class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-2.5 pl-9 pr-3 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white"
                            >
                            <i data-lucide="search" class="absolute left-3 top-3 w-4 h-4 text-gray-400"></i>
                        </div>
                    </div>

                    <!-- Cambodia Location select -->
                    <div class="space-y-1.5">
                        <label class="text-[10px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Cambodia Location</label>
                        <select 
                            x-model="selectedLocation"
                            class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none"
                        >
                            <option value="All">All Cambodia</option>
                            <option value="Phnom Penh">Phnom Penh</option>
                            <option value="Siem Reap">Siem Reap</option>
                            <option value="Battambang">Battambang</option>
                            <option value="Sihanoukville">Sihanoukville</option>
                            <option value="Kampot">Kampot</option>
                        </select>
                    </div>

                    <!-- Price Slider Min/Max inputs -->
                    <div class="space-y-1.5">
                        <label class="text-[10px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Price Range (USD)</label>
                        <div class="grid grid-cols-2 gap-2">
                            <input 
                                type="number" 
                                x-model.number="priceMin"
                                placeholder="Min"
                                class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-900 dark:text-white"
                            >
                            <input 
                                type="number" 
                                x-model.number="priceMax"
                                placeholder="Max"
                                class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-900 dark:text-white"
                            >
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ad Safety tips card -->
            <div class="bg-blue-500/10 dark:bg-blue-500/5 rounded-2xl border border-blue-500/20 dark:border-blue-900/40 p-5 space-y-3">
                <div class="flex items-center gap-2">
                    <i data-lucide="shield-check" class="w-5 h-5 text-blue-600 dark:text-blue-400"></i>
                    <h4 class="text-xs font-extrabold text-blue-700 dark:text-blue-300 uppercase tracking-wider">Safety First</h4>
                </div>
                <p class="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    Always inspect items closely, request high-quality photos, and perform handovers in safe, well-lit public zones. Never pay deposits in advance.
                </p>
            </div>
        </div>

        <!-- Column 2: Middle Main Feed Listings -->
        <div id="featured-ads-section" class="md:col-span-8 lg:col-span-6 space-y-6">
            
            <!-- Sort Tab Ribbon -->
            <div class="flex items-center justify-between flex-wrap gap-4">
                <div class="flex bg-white dark:bg-slate-900 p-1 border border-gray-100 dark:border-slate-800/85 rounded-xl text-xs">
                    <button 
                        @click="tab = 'All'"
                        class="px-4 py-2 rounded-lg font-bold transition-all cursor-pointer"
                        :class="tab === 'All' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'text-gray-400 hover:text-slate-950 dark:hover:text-white'"
                    >All Deals</button>
                    <button 
                        @click="tab = 'Popular'"
                        class="px-4 py-2 rounded-lg font-bold transition-all cursor-pointer"
                        :class="tab === 'Popular' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'text-gray-400 hover:text-slate-950 dark:hover:text-white'"
                    >Most Viewed</button>
                    <button 
                        @click="tab = 'Recent'"
                        class="px-4 py-2 rounded-lg font-bold transition-all cursor-pointer"
                        :class="tab === 'Recent' ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'text-gray-400 hover:text-slate-950 dark:hover:text-white'"
                    >Recently Posted</button>
                </div>
                <span class="text-xs font-bold text-gray-400" x-text="allAds.filter(ad => isMatched(ad)).length + ' Matching Listings'"></span>
            </div>

            <!-- Empty Results -->
            <div 
                x-show="allAds.filter(ad => isMatched(ad)).length === 0"
                class="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-gray-100 dark:border-slate-800 space-y-3"
                style="display: none;"
            >
                <div class="w-12 h-12 bg-gray-50 dark:bg-slate-950 text-gray-400 rounded-full flex items-center justify-center mx-auto">
                    <i data-lucide="info" class="w-6 h-6"></i>
                </div>
                <h4 class="text-sm font-bold text-slate-900 dark:text-white">No Matching Ads Found</h4>
                <p class="text-xs text-gray-400 max-w-xs mx-auto">Try widening your price filters, selecting All locations, or updating your keyword query.</p>
            </div>

            <!-- Listing Cards Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                @foreach($ads as $ad)
                    <div x-show="isMatched(@json($ad))" x-transition>
                        <x-ad-card :ad="$ad" />
                    </div>
                @endforeach
            </div>

            <!-- Laravel Pagination Links -->
            <div class="pt-4">
                {{ $ads->links() }}
            </div>
        </div>

        <!-- Column 3: Right Sidebar Promotions & Quick Views -->
        <div class="md:col-span-12 lg:col-span-3 space-y-6 lg:sticky lg:top-24">
            
            <!-- Quick categories selection card -->
            <div class="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-5 shadow-xs">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white mb-4">Trending Categories</h3>
                <div class="space-y-2">
                    @foreach($categoriesCount as $name => $count)
                        <button 
                            @click="selectedCategory = '{{ $name }}'"
                            class="w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            <span>{{ $name }}</span>
                            <span class="px-2.5 py-1 bg-gray-100 dark:bg-slate-950 text-[10px] text-gray-400 rounded-full">{{ $count }}</span>
                        </button>
                    @endforeach
                </div>
            </div>

            <!-- Promotional Card banner -->
            <div class="relative rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white p-5 border border-indigo-900/40 shadow-md">
                <div class="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
                <div class="space-y-3 z-10 relative">
                    <span class="px-2.5 py-1 bg-indigo-500/20 border border-indigo-400/20 text-[9px] font-black uppercase tracking-wider rounded-lg">Featured Seller Program</span>
                    <h4 class="text-sm font-bold font-display">Increase Sales by 3x with Premium Badges</h4>
                    <p class="text-[11px] text-gray-300 leading-relaxed">Verified Badges, priority listing indexing, and monthly analytics to watch your products move fast.</p>
                    <button class="bg-white text-indigo-950 font-black text-[10px] px-3.5 py-2 rounded-xl hover:bg-blue-50 transition-colors cursor-pointer w-full">Join Program</button>
                </div>
            </div>
        </div>

    </div>

</div>

<!-- Modal Components -->
@include('components.auth-modal')
@include('components.post-ad-modal')
@include('components.wishlist-modal')

@endsection
