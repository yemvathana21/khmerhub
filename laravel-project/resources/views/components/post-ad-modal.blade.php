<div 
    x-data="{ 
        open: false,
        title: '',
        category: 'Electronics',
        location: 'Phnom Penh',
        price: '',
        price_period: '',
        condition: 'New',
        description: '',
        phone: '',
        image_url: '',
        loading: false,

        imagePresets: [
            { name: 'iPhone', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800&h=600' },
            { name: 'Motorbike', url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800&h=600' },
            { name: 'MacBook', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800&h=600' },
            { name: 'Apartment', url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800&h=600' },
            { name: 'Shoes', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800&h=600' }
        ],

        init() {
            window.addEventListener('open-post-ad', () => {
                this.open = true;
            });
        },
        async handlePost() {
            this.loading = true;
            try {
                const response = await fetch('{{ route('ads.store') }}', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSR-Token': document.querySelector('meta[name=&quot;csrf-token&quot;]').getAttribute('content'),
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: JSON.stringify({
                        title: this.title,
                        category: this.category,
                        location: this.location,
                        price: this.price,
                        price_period: this.price_period,
                        condition: this.condition,
                        description: this.description,
                        phone: this.phone,
                        image_url: this.image_url
                    })
                });

                const data = await response.json();
                if (data.success) {
                    window.location.reload();
                } else {
                    alert('Could not submit form. Make sure you entered valid details.');
                }
            } catch (err) {
                alert('An error occurred while posting your listing.');
            } finally {
                this.loading = false;
            }
        }
    }"
    x-show="open"
    class="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300"
    style="display: none;"
    @keydown.escape.window="open = false"
>
    <!-- Background overlay click -->
    <div class="fixed inset-0 cursor-pointer" @click="open = false"></div>

    <!-- Modal Box Container -->
    <div 
        x-show="open"
        x-transition:enter="transition ease-out duration-300"
        x-transition:enter-start="opacity-0 scale-95 translate-y-4"
        x-transition:enter-end="opacity-100 scale-100 translate-y-0"
        x-transition:leave="transition ease-in duration-200"
        x-transition:leave-start="opacity-100 scale-100 translate-y-0"
        x-transition:leave-end="opacity-0 scale-95 translate-y-4"
        class="relative bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 p-6 sm:p-8 z-10 transition-colors duration-200 max-h-[90vh] overflow-y-auto"
    >
        <!-- Close Button -->
        <button 
            @click="open = false"
            class="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-slate-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
        >
            <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <!-- Header -->
        <div class="space-y-1 mb-6 text-center">
            <h3 class="text-xl font-black text-slate-900 dark:text-white font-display">Post Advertisement</h3>
            <p class="text-xs text-gray-400 font-bold uppercase tracking-wider">Fill in the fields to publish your listing instantly</p>
        </div>

        <!-- Posting Form -->
        <form @submit.prevent="handlePost()" class="space-y-5">
            
            <!-- Title -->
            <div class="space-y-1.5">
                <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Listing Title</label>
                <input 
                    type="text" 
                    x-model="title"
                    required
                    placeholder="e.g. iPhone 15 Pro Max 256GB Dual Sim"
                    class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                >
            </div>

            <!-- Categories and Location row -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                    <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Category</label>
                    <select 
                        x-model="category"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 px-3 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200 cursor-pointer"
                    >
                        <option value="Electronics">Electronics</option>
                        <option value="Vehicles">Vehicles</option>
                        <option value="Property">Property</option>
                        <option value="Jobs">Jobs & Services</option>
                        <option value="Fashion">Fashion & Apparel</option>
                        <option value="Home Goods">Home Goods</option>
                    </select>
                </div>

                <div class="space-y-1.5">
                    <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Location</label>
                    <select 
                        x-model="location"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 px-3 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200 cursor-pointer"
                    >
                        <option value="Phnom Penh">Phnom Penh</option>
                        <option value="Siem Reap">Siem Reap</option>
                        <option value="Battambang">Battambang</option>
                        <option value="Sihanoukville">Sihanoukville</option>
                        <option value="Kampot">Kampot</option>
                        <option value="Kandal">Kandal</option>
                    </select>
                </div>
            </div>

            <!-- Price and condition row -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                    <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Price (USD)</label>
                    <div class="relative">
                        <input 
                            type="number" 
                            x-model="price"
                            required
                            placeholder="e.g. 850"
                            class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 pl-8 pr-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                        >
                        <span class="absolute left-3.5 top-3.5 text-xs text-gray-400 font-extrabold">$</span>
                    </div>
                </div>

                <div class="space-y-1.5">
                    <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Condition</label>
                    <select 
                        x-model="condition"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 px-3 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200 cursor-pointer"
                    >
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Used">Used</option>
                        <option value="Fair">Fair</option>
                    </select>
                </div>
            </div>

            <!-- Description -->
            <div class="space-y-1.5">
                <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Ad Description</label>
                <textarea 
                    x-model="description"
                    rows="3"
                    placeholder="Provide detailed description of item (accessories included, minor scratches, warranty...)"
                    class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200 resize-none"
                ></textarea>
            </div>

            <!-- Seller Phone Contact -->
            <div class="space-y-1.5">
                <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Contact Phone Number</label>
                <div class="relative">
                    <input 
                        type="text" 
                        x-model="phone"
                        required
                        placeholder="e.g. +855 12 345 678"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                    >
                    <i data-lucide="phone" class="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400"></i>
                </div>
            </div>

            <!-- Photo Url or Preset picker -->
            <div class="space-y-2">
                <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Ad Image URL</label>
                <input 
                    type="url" 
                    x-model="image_url"
                    placeholder="https://example.com/item-photo.jpg"
                    class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 px-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                >
                <!-- Image presets helper -->
                <div class="space-y-1">
                    <span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Or Use Demo Presets:</span>
                    <div class="flex flex-wrap gap-1.5">
                        <template x-for="preset in imagePresets" :key="preset.name">
                            <button 
                                type="button"
                                @click="image_url = preset.url"
                                class="text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer"
                                :class="image_url === preset.url ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-gray-50 border-gray-100 hover:bg-gray-100 text-gray-500'"
                                x-text="preset.name"
                            ></button>
                        </template>
                    </div>
                </div>
            </div>

            <!-- Submit Button -->
            <button 
                type="submit"
                :disabled="loading"
                class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
                <i x-show="loading" class="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></i>
                <span>Publish Listing</span>
            </button>
        </form>
    </div>
</div>
