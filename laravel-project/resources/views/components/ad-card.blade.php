@props(['ad'])

<div 
    x-data="{ 
        get isWishlisted() {
            return ($store.wishlist || []).includes('{{ $ad->id }}');
        },
        toggleWishlist() {
            let list = [...($store.wishlist || [])];
            if (this.isWishlisted) {
                list = list.filter(id => id !== '{{ $ad->id }}');
            } else {
                list.push('{{ $ad->id }}');
            }
            window.dispatchEvent(new CustomEvent('wishlist-updated', { detail: list }));
        }
    }"
    class="group bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-100 dark:hover:border-blue-900/40 transition-all duration-300 flex flex-col justify-between h-full"
>
    <!-- Card Header / Image Section -->
    <div class="relative pt-[70%] w-full overflow-hidden bg-gray-50 dark:bg-slate-950">
        <!-- Main Product Image with Zoom hover effect -->
        <img 
            src="{{ $ad->image_url ?? 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=600' }}" 
            alt="{{ $ad->title }}" 
            class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
        >

        <!-- Condition Tag (Top Left) -->
        <div class="absolute top-3 left-3 z-10">
            @php
                $conditionColor = match($ad->condition) {
                    'New' => 'bg-green-500 text-white',
                    'Like New' => 'bg-blue-500 text-white',
                    'Used' => 'bg-amber-500 text-white',
                    'Fair' => 'bg-red-500 text-white',
                    default => 'bg-gray-500 text-white'
                };
            @endphp
            <span class="px-2.5 py-1 text-[9px] font-black uppercase tracking-wider rounded-lg shadow-sm {{ $conditionColor }}">
                {{ $ad->condition }}
            </span>
        </div>

        <!-- Wishlist Button (Top Right) -->
        <button 
            @click.stop="toggleWishlist()"
            class="absolute top-3 right-3 z-10 w-8.5 h-8.5 rounded-full flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
            :class="isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/75 dark:bg-slate-900/75 text-gray-500 hover:text-red-500'"
        >
            <i data-lucide="heart" class="w-4.5 h-4.5" :class="{ 'fill-current': isWishlisted }"></i>
        </button>

        <!-- Price Tag (Bottom Left) -->
        <div class="absolute bottom-3 left-3 z-10 bg-slate-950/85 backdrop-blur-md text-white rounded-xl px-3 py-1.5 flex items-baseline gap-0.5 shadow-md">
            <span class="text-xs font-black text-blue-400">$</span>
            <span class="text-sm font-extrabold tracking-tight">{{ number_format($ad->price) }}</span>
            @if($ad->price_period)
                <span class="text-[9px] text-gray-400 font-bold">/{{ $ad->price_period }}</span>
            @endif
        </div>
    </div>

    <!-- Card Body Content -->
    <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div class="space-y-1">
            <!-- Category and Date Row -->
            <div class="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                <span>{{ $ad->category }}</span>
                <span>{{ $ad->timeAgo }}</span>
            </div>

            <!-- Title -->
            <h3 class="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                <a href="{{ route('ads.show', $ad->id) }}">{{ $ad->title }}</a>
            </h3>
        </div>

        <!-- Divider -->
        <div class="h-[1px] bg-gray-100 dark:bg-slate-800/60 w-full"></div>

        <!-- Card Footer (Location & Seller profile) -->
        <div class="flex items-center justify-between gap-2">
            <!-- Location Badge -->
            <div class="flex items-center gap-1 text-[11px] text-gray-500 dark:text-slate-400 font-medium truncate">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-gray-400 shrink-0"></i>
                <span class="truncate">{{ $ad->location }}</span>
            </div>

            <!-- Seller Small Profile -->
            @if($ad->user)
                <div class="flex items-center gap-1.5 shrink-0">
                    <img 
                        src="{{ $ad->user->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=80' }}" 
                        alt="{{ $ad->user->name }}"
                        class="w-5.5 h-5.5 rounded-full object-cover border border-gray-100 dark:border-slate-800"
                        title="Posted by {{ $ad->user->name }}"
                    >
                    @if($ad->user->verified)
                        <i data-lucide="check-circle" class="w-3 h-3 text-blue-500" title="Verified Seller"></i>
                    @endif
                </div>
            @endif
        </div>
    </div>
</div>
