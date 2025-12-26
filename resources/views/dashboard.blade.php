@extends('layouts.app')

@section('content')
<div class="min-h-screen bg-gray-50">
    <!-- Sidebar (Desktop & Tablet only) -->
    @include('components.sidebar')
    
    <!-- Main Content Wrapper -->
    <div class="lg:pl-64">
        <!-- Header -->
        @include('components.header')
        
        <!-- Mobile Menu Overlay -->
        @include('components.mobile-menu')
        
        <!-- Main Content -->
        <main class="max-w-7xl mx-auto px-4 py-8 pb-20 lg:pb-8">
            <!-- Page Title -->
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div>
                    <h1 class="text-3xl font-semibold tracking-tight">Daily Operations</h1>
                    <p class="text-sm text-gray-500 mt-1" id="current-date"></p>
                </div>
                <div class="flex gap-2">
                    <button class="px-4 py-2 border border-gray-200 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-colors">
                        <i data-lucide="download" class="w-4 h-4"></i>
                        <span class="hidden sm:inline">Export</span>
                    </button>
                    <button id="refresh-btn" class="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                        <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
            
            <!-- Mobile Search -->
            <div class="md:hidden mb-6">
                <div class="relative">
                    <i data-lucide="search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"></i>
                    <input 
                        type="text" 
                        id="mobile-search-input"
                        class="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Search patients, actions..."
                    >
                </div>
            </div>
            
            <!-- KPI Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                @include('components.kpi-card', [
                    'icon' => 'users',
                    'label' => 'Active Patients',
                    'value' => '128',
                    'badge' => '+12%',
                    'color' => 'blue',
                    'id' => 'active-patients'
                ])
                
                @include('components.kpi-card', [
                    'icon' => 'file-text',
                    'label' => 'Pending Disclosures',
                    'value' => '18',
                    'badge' => 'Urgent',
                    'color' => 'amber',
                    'id' => 'pending-disclosures'
                ])
                
                @include('components.kpi-card', [
                    'icon' => 'package',
                    'label' => 'Inventory Alerts',
                    'value' => '5',
                    'badge' => 'Alert',
                    'color' => 'red',
                    'id' => 'inventory-alerts'
                ])
                
                @include('components.kpi-card', [
                    'icon' => 'dollar-sign',
                    'label' => 'Today\'s Revenue',
                    'value' => '$24,850',
                    'badge' => '+8%',
                    'color' => 'green',
                    'id' => 'revenue'
                ])
            </div>
            
            <!-- Chart Widgets -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                @include('components.chart-widget', [
                    'id' => 'pie-chart',
                    'title' => 'Inventory Distribution',
                    'type' => 'pie'
                ])
                
                @include('components.analytics-card', [
                    'title' => 'Revenue',
                    'value' => '$24,850',
                    'trend' => '+8%',
                    'color' => 'green'
                ])
                
                @include('components.chart-widget', [
                    'id' => 'bar-chart',
                    'title' => 'Patient Flow (Last 7 Days)',
                    'type' => 'bar'
                ])
                
                @include('components.chart-widget', [
                    'id' => 'line-chart',
                    'title' => 'Revenue & New Patients (Last 7 Days)',
                    'type' => 'line'
                ])
            </div>
            
            <!-- Actions Table -->
            <div class="bg-white border border-gray-200 rounded-2xl shadow-sm">
                <!-- Filter Tabs -->
                <div class="p-4 flex gap-2 border-b overflow-x-auto no-scrollbar">
                    <button class="status-filter-btn px-4 py-2 rounded-xl text-sm whitespace-nowrap bg-blue-600 text-white" data-status="all">
                        All
                    </button>
                    <button class="status-filter-btn px-4 py-2 rounded-xl text-sm whitespace-nowrap bg-gray-100 hover:bg-gray-200" data-status="pending">
                        Pending
                    </button>
                    <button class="status-filter-btn px-4 py-2 rounded-xl text-sm whitespace-nowrap bg-gray-100 hover:bg-gray-200" data-status="in-progress">
                        In Progress
                    </button>
                    <button class="status-filter-btn px-4 py-2 rounded-xl text-sm whitespace-nowrap bg-gray-100 hover:bg-gray-200" data-status="completed">
                        Completed
                    </button>
                </div>
                
                <!-- Desktop Table View -->
                @include('components.action-table')
                
                <!-- Mobile Card View -->
                @include('components.action-mobile')
                
                <!-- Empty State -->
                <div id="empty-state" class="p-12 text-center hidden">
                    <i data-lucide="alert-circle" class="w-10 h-10 mx-auto text-gray-400 mb-3"></i>
                    <p class="text-gray-500">No matching records</p>
                </div>
                
                <!-- Pagination -->
                <div id="pagination" class="p-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p class="text-sm text-gray-600" id="pagination-info"></p>
                    <div class="flex gap-2">
                        <button id="prev-page" class="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                            <i data-lucide="chevron-left" class="w-4 h-4"></i>
                        </button>
                        <div id="page-numbers" class="flex gap-1"></div>
                        <button id="next-page" class="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                            <i data-lucide="chevron-right" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        </main>
        
        <!-- Mobile Bottom Navigation -->
        @include('components.bottom-nav')
    </div>
</div>
@endsection