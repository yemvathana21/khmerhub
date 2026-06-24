<div 
    x-data="{ 
        open: false,
        allAds: [], // Populated on boot/loaded in parent

        init() {
            window.addEventListener('open-wishlist', () => {
                this.open = true;
            });
            
            // Listen for changes from other elements
            window.addEventListener('wishlist-updated', () => {
                this.$forceUpdate();
            });
        },
        get wishlistedItems() {
            const list = $store.wishlist || [];
            return this.allAds.filter(ad => list.includes(ad.id.toString()));
        },
        removeItem(id) {
            let list = [...($store.wishlist || [])];
            list = list.filter(item => item !== id.toString());
            window.dispatchEvent(new CustomEvent('wishlist-updated', { detail: list }));
        }
    }"
    x-show="open"
    class="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white dark:bg-slate-900 shadow-2xl border-l border-gray-100 dark:border-slate-800 p-6 flex flex-col justify-between transition-transform duration-300 transform"
    x-transition:enter="transition ease-out duration-300"
    x-transition:enter-start="translate-x-full"
    x-transition:enter-end="translate-x-0"
    x-transition:leave="transition ease-in duration-200"
    x-transition:leave-start="translate-x-0"
    x-transition:leave-end="translate-x-full"
    style="display: none;"
    @click.away="open = false"
>
    <!-- Header -->
    <div class="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-800/80">
        <div class="flex items-center gap-2">
            <i data-lucide="heart" class="w-5 h-5 text-red-500 fill-current"></i>
            <h3 class="text-base font-black text-slate-900 dark:text-white font-display">My Wishlist</h3>
        </div>
        <button 
            @click="open = false"
            class="p-1.5 text-gray-400 hover:text-slate-900 dark:hover:text-white rounded-lg cursor-pointer"
        >
            <i data-lucide="x" class="w-5 h-5"></i>
        </button>
    </div>

    <!-- Scrollable Items Container -->
    <div class="flex-1 overflow-y-auto py-4 space-y-3">
        <!-- Empty state -->
        <div x-show="wishlistedItems.length === 0" class="text-center py-12 space-y-3">
            <div class="w-12 h-12 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
                <i data-lucide="heart" class="w-6 h-6"></i>
            </div>
            <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Your wishlist is empty</p>
        </div>

        <!-- Populated State -->
        <template x-for="item in wishlistedItems" :key="item.id">
            <div class="flex gap-3 p-3 bg-gray-50/50 dark:bg-slate-950/40 rounded-xl border border-gray-100 dark:border-slate-800/60 items-center justify-between hover:border-red-100 dark:hover:border-red-950/30 transition-all duration-300">
                <div class="flex items-center gap-3">
                    <img :src="item.image_url" :alt="item.title" class="w-12 h-12 rounded-lg object-cover bg-white">
                    <div class="space-y-0.5">
                        <h4 class="text-xs font-bold text-slate-950 dark:text-white line-clamp-1" x-text="item.title"></h4>
                        <p class="text-xs font-black text-blue-600 dark:text-blue-400" x-text="'$' + Number(item.price).toLocaleString()"></p>
                    </div>
                </div>
                <button 
                    @click="removeItem(item.id)"
                    class="p-1.5 text-gray-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                    title="Remove from favorites"
                >
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
            </div>
        </template>
    </div>

    <!-- Bottom Actions -->
    <div class="pt-4 border-t border-gray-100 dark:border-slate-800/80">
        <button 
            @click="open = false; document.getElementById('featured-ads-section')?.scrollIntoView({ behavior: 'smooth' })"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer"
        >
            Continue Shopping
        </button>
    </div>
</div>
