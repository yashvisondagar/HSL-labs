<div class="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
    <div class="flex justify-between mb-4">
        <div class="w-12 h-12 bg-{{ $color }}-50 rounded-xl flex items-center justify-center text-{{ $color }}-600">
            <i data-lucide="{{ $icon }}" class="w-6 h-6"></i>
        </div>
        <span class="text-xs px-2 py-1 h-fit rounded-full bg-{{ $color }}-50 text-{{ $color }}-600 font-medium">
            {{ $badge }}
        </span>
    </div>
    <p class="text-sm text-gray-500 mb-1">{{ $label }}</p>
    <p class="text-3xl font-semibold tracking-tight" id="{{ $id }}-value">{{ $value }}</p>
</div>