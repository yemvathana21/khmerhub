<!DOCTYPE html>
<html lang="en" x-data="{ darkMode: localStorage.getItem('darkMode') === 'true' }" :class="{ 'dark': darkMode }">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>MarketPlace - Buy & Sell Anything Local</title>
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
    
    <!-- Vite Assets (Alternative: Tailwind CDN if offline fallback is required) -->
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    
    <!-- Alpine JS (Pre-registered fallback or loaded from app.js) -->
    <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
    
    <!-- Lucide Icons Script -->
    <script src="https://unpkg.com/lucide@latest"></script>
    
    <style>
        body {
            font-family: 'Inter', sans-serif;
        }
        h1, h2, h3, .font-display {
            font-family: 'Space Grotesk', sans-serif;
        }
    </style>
</head>
<body class="bg-gray-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 min-h-screen flex flex-col justify-between transition-colors duration-200">

    <!-- Header / Navbar -->
    <header class="w-full sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 z-40 transition-all duration-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            
            <!-- Logo -->
            <a href="{{ route('ads.index') }}" class="flex items-center gap-2">
                <div class="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-sm shadow-blue-500/20">
                    M
                </div>
                <div>
                    <h1 class="text-sm font-black text-slate-900 dark:text-white leading-none">MarketPlace</h1>
                    <span class="text-[9px] text-gray-400 dark:text-slate-500 font-bold uppercase tracking-wider">Cambodia Local</span>
                </div>
            </a>

            <!-- Search / Filter Indicators (Alpine can proxy to index variables) -->
            <div class="hidden md:flex flex-1 max-w-md mx-6">
                <!-- Alpine proxy input handled in child template -->
            </div>

            <!-- Actions Row -->
            <div class="flex items-center gap-2.5 sm:gap-4">
                
                <!-- Toggle Dark Mode -->
                <button 
                    @click="darkMode = !darkMode; localStorage.setItem('darkMode', darkMode)"
                    class="p-2 text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Toggle Theme"
                >
                    <i data-lucide="sun" class="w-5 h-5 block dark:hidden"></i>
                    <i data-lucide="moon" class="w-5 h-5 hidden dark:block"></i>
                </button>

                <!-- Notifications Button -->
                <div class="relative" x-data="{ open: false }">
                    <button 
                        @click="open = !open"
                        class="p-2 text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
                    >
                        <i data-lucide="bell" class="w-5 h-5"></i>
                        <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <!-- Small Notifications Dropdown -->
                    <div 
                        x-show="open" 
                        @click.away="open = false"
                        x-transition
                        class="absolute right-0 mt-2 w-72 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xl text-xs space-y-3 z-50"
                        style="display: none;"
                    >
                        <h4 class="font-extrabold text-slate-900 dark:text-white">Notifications</h4>
                        <div class="space-y-2 max-h-48 overflow-y-auto">
                            <div class="p-2 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg">
                                <p class="font-bold text-slate-800 dark:text-slate-200">Welcome to MarketPlace!</p>
                                <span class="text-[9px] text-gray-400">Just now</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Open Wishlist (Alpine triggers local storage wishlist event) -->
                <button 
                    @click="$dispatch('open-wishlist')"
                    class="p-2 text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
                >
                    <i data-lucide="heart" class="w-5 h-5"></i>
                    <span 
                        class="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black h-4 px-1.5 rounded-full flex items-center justify-center shadow-xs"
                        x-text="$store.wishlist ? $store.wishlist.length : 0"
                    >0</span>
                </button>

                <!-- Sell Button -->
                <button 
                    @click="$dispatch('open-post-ad')"
                    class="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 cursor-pointer flex items-center gap-1.5"
                >
                    <i data-lucide="plus" class="w-3.5 h-3.5"></i> Post Ad
                </button>

                <!-- Auth/Profile Trigger -->
                @auth
                    <div class="flex items-center gap-2 pl-2 border-l border-gray-100 dark:border-slate-800">
                        <img 
                            src="{{ Auth::user()->avatar ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150&h=150' }}" 
                            alt="{{ Auth::user()->name }}"
                            class="w-8 h-8 rounded-full object-cover border-2 border-blue-100 dark:border-slate-800"
                        >
                        <form method="POST" action="{{ route('logout') }}" class="hidden" id="logout-form">
                            @csrf
                        </form>
                        <button 
                            onclick="document.getElementById('logout-form').submit();"
                            class="text-[10px] font-bold text-gray-400 hover:text-red-500 transition-colors hidden sm:block cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>
                @else
                    <button 
                        @click="$dispatch('open-auth')"
                        class="text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                        Sign In
                    </button>
                @endauth

            </div>
        </div>
    </header>

    <!-- Content Slot -->
    <main class="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        @yield('content')
    </main>

    <!-- Footer -->
    <footer class="w-full bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 py-6 px-4 mt-16 text-center text-xs text-gray-400 dark:text-slate-500 font-bold transition-colors duration-200">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2026 MarketPlace Inc. All rights reserved.</p>
            <div class="flex gap-4">
                <a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy Policy</a>
                <a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms of Service</a>
                <a href="#" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Site Map</a>
            </div>
        </div>
    </footer>

    <!-- Initialize Lucide Icons -->
    <script>
        lucide.createIcons();
        
        // Wishlist reactive store globally
        document.addEventListener('alpine:init', () => {
            const saved = JSON.parse(localStorage.getItem('wishlist') || '[]');
            Alpine.store('wishlist', saved);
            
            window.addEventListener('wishlist-updated', (e) => {
                Alpine.store('wishlist', e.detail);
                localStorage.setItem('wishlist', JSON.stringify(e.detail));
            });
        });
    </script>
</body>
</html>
