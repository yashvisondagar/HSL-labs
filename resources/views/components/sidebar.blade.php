<!-- Desktop & Tablet Sidebar (hidden on mobile) -->
<aside class="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:z-50 lg:w-64 bg-white border-r border-gray-200">
    <!-- Logo Section -->
    <div class="flex items-center gap-2 h-16 px-6 border-b border-gray-200">
        <div class="w-9 h-9 bg-blue-600 rounded-xl text-white font-semibold flex items-center justify-center">
            HSL
        </div>
        <span class="font-semibold text-lg">HSL Labs</span>
    </div>
    
    <!-- Navigation -->
    <nav class="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-50 text-blue-600 font-medium transition-colors">
            <i data-lucide="layout-dashboard" class="w-5 h-5"></i>
            <span>Dashboard</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="users" class="w-5 h-5"></i>
            <span>Patients</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="package" class="w-5 h-5"></i>
            <span>Inventory</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="file-text" class="w-5 h-5"></i>
            <span>Billing</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="bar-chart-3" class="w-5 h-5"></i>
            <span>Reports</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="activity" class="w-5 h-5"></i>
            <span>Analytics</span>
        </a>
        
        <!-- Divider -->
        <div class="border-t border-gray-200 my-4"></div>
        
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="settings" class="w-5 h-5"></i>
            <span>Settings</span>
        </a>
        <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors">
            <i data-lucide="help-circle" class="w-5 h-5"></i>
            <span>Help & Support</span>
        </a>
    </nav>
    
    <!-- User Profile at Bottom -->
    <div class="p-4 border-t border-gray-200">
        <div class="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"></div>
            <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 truncate">Dr. Sarah Smith</p>
                <p class="text-xs text-gray-500 truncate">Administrator</p>
            </div>
            <i data-lucide="chevron-right" class="w-4 h-4 text-gray-400"></i>
        </div>
    </div>
</aside>