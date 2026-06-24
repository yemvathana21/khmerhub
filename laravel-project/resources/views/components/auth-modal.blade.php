<div 
    x-data="{ 
        open: false,
        mode: 'login', // 'login' or 'register'
        name: '',
        email: '',
        password: '',
        loading: false,
        errorMsg: '',

        init() {
            window.addEventListener('open-auth', () => {
                this.open = true;
                this.errorMsg = '';
            });
        },
        async handleSubmit() {
            this.loading = true;
            this.errorMsg = '';
            const route = this.mode === 'login' ? '{{ route('login') }}' : '{{ route('register') }}';
            const payload = this.mode === 'login' 
                ? { email: this.email, password: this.password }
                : { name: this.name, email: this.email, password: this.password };

            try {
                const response = await fetch(route, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSR-Token': document.querySelector('meta[name=&quot;csrf-token&quot;]').getAttribute('content'),
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || 'Authentication failed. Please verify your fields.');
                }

                if (data.success) {
                    // Refresh parent context to update server Auth states
                    window.location.reload();
                }
            } catch (err) {
                this.errorMsg = err.message;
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

    <!-- Modal Card Box -->
    <div 
        x-show="open"
        x-transition:enter="transition ease-out duration-300"
        x-transition:enter-start="opacity-0 scale-95 translate-y-4"
        x-transition:enter-end="opacity-100 scale-100 translate-y-0"
        x-transition:leave="transition ease-in duration-200"
        x-transition:leave-start="opacity-100 scale-100 translate-y-0"
        x-transition:leave-end="opacity-0 scale-95 translate-y-4"
        class="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-800 p-6 sm:p-8 z-10 transition-colors duration-200"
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
            <h3 class="text-xl font-black text-slate-900 dark:text-white font-display">
                <span x-show="mode === 'login'">Welcome Back</span>
                <span x-show="mode === 'register'">Create Account</span>
            </h3>
            <p class="text-xs text-gray-400 font-bold uppercase tracking-wider">
                <span x-show="mode === 'login'">Access your local trading profile</span>
                <span x-show="mode === 'register'">Join Cambodia\'s cleanest marketplace</span>
            </p>
        </div>

        <!-- Alert Danger box -->
        <div x-show="errorMsg" class="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-3.5 rounded-xl text-xs font-bold mb-5 flex items-center gap-2">
            <i data-lucide="alert-circle" class="w-4 h-4 shrink-0"></i>
            <span x-text="errorMsg"></span>
        </div>

        <!-- Authentication Form -->
        <form @submit.prevent="handleSubmit()" class="space-y-4">
            
            <!-- Registration Name -->
            <div class="space-y-1.5" x-show="mode === 'register'">
                <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Full Name</label>
                <div class="relative">
                    <input 
                        type="text" 
                        x-model="name"
                        :required="mode === 'register'"
                        placeholder="e.g. Sok Dara"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                    >
                    <i data-lucide="user" class="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400"></i>
                </div>
            </div>

            <!-- Email Address -->
            <div class="space-y-1.5">
                <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Email Address</label>
                <div class="relative">
                    <input 
                        type="email" 
                        x-model="email"
                        required
                        placeholder="name@example.com"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                    >
                    <i data-lucide="mail" class="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400"></i>
                </div>
            </div>

            <!-- Password -->
            <div class="space-y-1.5">
                <div class="flex justify-between items-center">
                    <label class="text-[11px] font-black text-slate-900 dark:text-slate-300 uppercase tracking-wider">Password</label>
                    <a href="#" x-show="mode === 'login'" class="text-[10px] font-bold text-blue-600 dark:text-blue-400 hover:underline">Forgot password?</a>
                </div>
                <div class="relative">
                    <input 
                        type="password" 
                        x-model="password"
                        required
                        placeholder="••••••••"
                        class="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:border-blue-500 text-slate-900 dark:text-white transition-colors duration-200"
                    >
                    <i data-lucide="lock" class="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400"></i>
                </div>
            </div>

            <!-- Submit Button -->
            <button 
                type="submit"
                :disabled="loading"
                class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg shadow-blue-500/10 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
            >
                <i x-show="loading" class="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></i>
                <span x-text="loading ? 'Authenticating...' : (mode === 'login' ? 'Sign In' : 'Create Profile')"></span>
            </button>
        </form>

        <!-- Toggle Sign In/Up states -->
        <div class="mt-6 text-center text-xs font-bold text-gray-400 pt-5 border-t border-gray-100 dark:border-slate-800/60">
            <span x-show="mode === 'login'">New to MarketPlace?</span>
            <span x-show="mode === 'register'">Already have an account?</span>
            <button 
                @click="mode = (mode === 'login' ? 'register' : 'login')"
                class="text-blue-600 dark:text-blue-400 hover:underline ml-1 cursor-pointer font-extrabold"
                x-text="mode === 'login' ? 'Register Now' : 'Sign In'"
            ></button>
        </div>
    </div>
</div>
