<div class="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow">
    <p class="text-sm text-gray-500 mb-4">{{ $title }}</p>
    
    @if($type === 'bar')
        <div id="{{ $id }}" class="flex items-end h-32 gap-1"></div>
        <div id="{{ $id }}-labels" class="flex justify-between text-xs text-gray-400 mt-2"></div>
    @elseif($type === 'line')
        <svg id="{{ $id }}" class="w-full h-32" viewBox="0 0 100 100" preserveAspectRatio="none"></svg>
        <div id="{{ $id }}-labels" class="flex justify-between text-xs text-gray-400 mt-2"></div>
    @elseif($type === 'pie')
        <svg id="{{ $id }}" class="w-full h-32" viewBox="0 0 32 32"></svg>
    @endif
</div>