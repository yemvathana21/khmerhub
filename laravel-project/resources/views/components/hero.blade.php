<div 
    x-data="{ 
        activeSlide: 0,
        slides: [
            {
                title: 'Discover Local Listings Across Cambodia',
                desc: 'Find phones, vehicles, jobs, properties, and direct deals close to home with zero commission.',
                cta: 'Browse Deals',
                color: 'from-blue-600 to-indigo-700',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200'
            },
            {
                title: 'Turn Your Unused Items Into Fast Cash',
                desc: 'Post an ad within seconds! Reach thousands of verified buyers in Phnom Penh, Siem Reap, & Sihanoukville.',
                cta: 'Post an Ad Now',
                color: 'from-emerald-600 to-teal-700',
                image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200'
            },
            {
                title: 'Verified Buyers, Instant Local Chats',
                desc: 'Shop securely with top sellers, safe handovers, and full description checks.',
                cta: 'Learn Safety Tips',
                color: 'from-purple-600 to-pink-700',
                image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200'
            }
        ],
        init() {
            setInterval(() => {
                this.activeSlide = (this.activeSlide + 1) % this.slides.length;
            }, 6000);
        }
    }"
    class="relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl mb-12 bg-slate-900 transition-colors duration-200"
>
    <!-- Background Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-r opacity-95 transition-all duration-700 z-10" :class="slides[activeSlide].color"></div>

    <!-- Background Image -->
    <template x-for="(slide, index) in slides" :key="index">
        <div 
            x-show="activeSlide === index" 
            x-transition:enter="transition ease-out duration-700"
            x-transition:enter-start="opacity-0 scale-105"
            x-transition:enter-end="opacity-100 scale-100"
            x-transition:leave="transition ease-in duration-300"
            x-transition:leave-start="opacity-100 scale-100"
            x-transition:leave-end="opacity-0 scale-95"
            class="absolute inset-0 w-full h-full object-cover opacity-15"
            :style="'background-image: url(' + slide.image + '); background-size: cover; background-position: center;'"
        ></div>
    </template>

    <!-- Slide Content -->
    <div class="relative z-20 px-6 sm:px-12 lg:px-16 py-12 sm:py-16 md:py-20 lg:py-24 max-w-2xl text-white">
        <div class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-wider mb-5">
            <span class="w-2 h-2 bg-green-400 rounded-full animate-ping"></span> 
            Direct Trading Portal
        </div>

        <template x-for="(slide, index) in slides" :key="index">
            <div x-show="activeSlide === index" class="space-y-4">
                <h2 
                    class="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight font-display"
                    x-text="slide.title"
                ></h2>
                <p 
                    class="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-lg"
                    x-text="slide.desc"
                ></p>
                <div class="pt-4 flex flex-wrap gap-3">
                    <button 
                        @click="slide.cta.includes('Post') ? $dispatch('open-post-ad') : document.getElementById('featured-ads-section')?.scrollIntoView({ behavior: 'smooth' })"
                        class="bg-white text-slate-900 hover:bg-blue-50 font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center gap-2"
                    >
                        <span x-text="slide.cta"></span>
                        <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </button>
                    <button 
                        @click="document.getElementById('featured-ads-section')?.scrollIntoView({ behavior: 'smooth' })"
                        class="bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-xs px-5 py-3 rounded-xl transition-all cursor-pointer"
                    >
                        See Ads
                    </button>
                </div>
            </div>
        </template>
    </div>

    <!-- Bottom Carousel Indicators -->
    <div class="absolute bottom-6 right-6 z-20 flex gap-2">
        <template x-for="(slide, index) in slides" :key="index">
            <button 
                @click="activeSlide = index"
                class="h-2 rounded-full transition-all duration-300 cursor-pointer"
                :class="activeSlide === index ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/60'"
            ></button>
        </template>
    </div>
</div>
