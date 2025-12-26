<header class="sticky top-0 z-40 bg-white border-b shadow-sm lg:ml-64">
    <div class="flex items-center justify-between h-16 px-4 lg:px-6">
        <!-- Left: Mobile Menu Toggle + Logo (mobile only) -->
        <div class="flex items-center gap-4">
            <button id="mobile-menu-toggle" class="lg:hidden p-2 rounded-lg hover:bg-gray-100">
                <i data-lucide="menu" class="w-5 h-5"></i>
            </button>
            <div class="flex lg:hidden items-center gap-2">
                <div class="w-9 h-9 bg-blue-600 rounded-xl text-white font-semibold flex items-center justify-center">
                    HSL
                </div>
                <span class="hidden sm:block font-semibold text-lg">HSL Labs</span>
            </div>
        </div>
        
        <!-- Center: Search (Desktop & Tablet) -->
        <div class="hidden md:flex relative max-w-md w-full mx-8">
            <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"></i>
            <input 
                type="text" 
                id="desktop-search-input"
                class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Search patients, actions..."
            >
        </div>
        
        <!-- Right: Actions -->
        <div class="flex items-center gap-3">
            <button class="relative p-2 rounded-xl hover:bg-gray-100">
                <i data-lucide="bell" class="w-5 h-5 text-gray-600"></i>
                <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button class="hidden sm:flex gap-2 items-center px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                <i data-lucide="calendar" class="w-4 h-4"></i>
                Schedule
            </button>
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
        </div>
    </div>
</header>