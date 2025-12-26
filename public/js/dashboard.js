// Dashboard State
let state = {
    kpi: {
        activePatients: 128,
        pendingDisclosures: 18,
        inventoryAlerts: 5,
        revenue: 24850,
    },
    actions: [
        {
            id: 1,
            patient: "Sarah Johnson",
            type: "Disclosure",
            priority: "high",
            time: "10 min ago",
            status: "pending",
            timestamp: Date.now() - 600000,
        },
        {
            id: 2,
            patient: "Michael Chen",
            type: "Intake",
            priority: "medium",
            time: "25 min ago",
            status: "pending",
            timestamp: Date.now() - 1500000,
        },
        {
            id: 3,
            patient: "Emma Davis",
            type: "Packaging",
            priority: "high",
            time: "1 hour ago",
            status: "in-progress",
            timestamp: Date.now() - 3600000,
        },
        {
            id: 4,
            patient: "James Wilson",
            type: "Billing",
            priority: "low",
            time: "2 hours ago",
            status: "completed",
            timestamp: Date.now() - 7200000,
        },
        {
            id: 5,
            patient: "Lisa Anderson",
            type: "Disclosure",
            priority: "medium",
            time: "2 hours ago",
            status: "pending",
            timestamp: Date.now() - 7200000,
        },
        {
            id: 6,
            patient: "Robert Martinez",
            type: "Intake",
            priority: "high",
            time: "3 hours ago",
            status: "in-progress",
            timestamp: Date.now() - 10800000,
        },
        {
            id: 7,
            patient: "Jennifer Taylor",
            type: "Packaging",
            priority: "low",
            time: "4 hours ago",
            status: "completed",
            timestamp: Date.now() - 14400000,
        },
        {
            id: 8,
            patient: "David Brown",
            type: "Billing",
            priority: "medium",
            time: "5 hours ago",
            status: "pending",
            timestamp: Date.now() - 18000000,
        },
        {
            id: 9,
            patient: "Maria Garcia",
            type: "Disclosure",
            priority: "high",
            time: "6 hours ago",
            status: "in-progress",
            timestamp: Date.now() - 21600000,
        },
        {
            id: 10,
            patient: "Christopher Lee",
            type: "Intake",
            priority: "low",
            time: "7 hours ago",
            status: "completed",
            timestamp: Date.now() - 25200000,
        },
        {
            id: 11,
            patient: "Amanda White",
            type: "Packaging",
            priority: "medium",
            time: "8 hours ago",
            status: "pending",
            timestamp: Date.now() - 28800000,
        },
        {
            id: 12,
            patient: "Daniel Harris",
            type: "Billing",
            priority: "high",
            time: "9 hours ago",
            status: "in-progress",
            timestamp: Date.now() - 32400000,
        },
    ],
    searchQuery: "",
    selectedStatus: "all",
    currentPage: 1,
    itemsPerPage: 10,
};

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
    initializeDashboard();
});

function initializeDashboard() {
    // Set current date
    updateCurrentDate();

    // Initialize mobile menu
    setupMobileMenu();

    // Initialize search
    setupSearch();

    // Initialize filters
    setupFilters();

    // Initialize pagination
    setupPagination();

    // Render initial data
    renderActions();

    // Initialize charts
    renderCharts();

    // Start KPI updates
    startKPIUpdates();

    // Setup refresh button
    setupRefresh();

    // Reinitialize Lucide icons
    lucide.createIcons();
}

function updateCurrentDate() {
    const dateEl = document.getElementById("current-date");
    if (dateEl) {
        const options = {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
        };
        dateEl.textContent = new Date().toLocaleDateString("en-US", options);
    }
}

// Mobile Menu
function setupMobileMenu() {
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const menuClose = document.getElementById("mobile-menu-close");
    const menu = document.getElementById("mobile-menu");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", () => {
            menu.classList.remove("-translate-x-full");
        });
    }

    if (menuClose && menu) {
        menuClose.addEventListener("click", () => {
            menu.classList.add("-translate-x-full");
        });
    }
}

// Search
function setupSearch() {
    const desktopSearch = document.getElementById("desktop-search-input");
    const mobileSearch = document.getElementById("mobile-search-input");

    if (desktopSearch) {
        desktopSearch.addEventListener("input", (e) => {
            state.searchQuery = e.target.value;
            state.currentPage = 1;
            renderActions();
        });
    }

    if (mobileSearch) {
        mobileSearch.addEventListener("input", (e) => {
            state.searchQuery = e.target.value;
            state.currentPage = 1;
            renderActions();
        });
    }
}

// Filters
function setupFilters() {
    const filterButtons = document.querySelectorAll(".status-filter-btn");

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            // Update active button
            filterButtons.forEach((b) => {
                b.classList.remove("bg-blue-600", "text-white");
                b.classList.add("bg-gray-100", "hover:bg-gray-200");
            });
            btn.classList.remove("bg-gray-100", "hover:bg-gray-200");
            btn.classList.add("bg-blue-600", "text-white");

            // Update filter state
            state.selectedStatus = btn.getAttribute("data-status");
            state.currentPage = 1;
            renderActions();
        });
    });
}

// Pagination
function setupPagination() {
    const prevBtn = document.getElementById("prev-page");
    const nextBtn = document.getElementById("next-page");

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (state.currentPage > 1) {
                state.currentPage--;
                renderActions();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            const totalPages = Math.ceil(
                getFilteredActions().length / state.itemsPerPage
            );
            if (state.currentPage < totalPages) {
                state.currentPage++;
                renderActions();
            }
        });
    }
}

// Filter actions
function getFilteredActions() {
    return state.actions.filter((action) => {
        const statusMatch =
            state.selectedStatus === "all" ||
            action.status === state.selectedStatus;
        const searchMatch =
            action.patient
                .toLowerCase()
                .includes(state.searchQuery.toLowerCase()) ||
            action.type.toLowerCase().includes(state.searchQuery.toLowerCase());
        return statusMatch && searchMatch;
    });
}

// Get paginated actions
function getPaginatedActions() {
    const filtered = getFilteredActions();
    const start = (state.currentPage - 1) * state.itemsPerPage;
    return filtered.slice(start, start + state.itemsPerPage);
}

// Render actions
function renderActions() {
    const filteredActions = getFilteredActions();
    const paginatedActions = getPaginatedActions();
    const totalPages = Math.ceil(filteredActions.length / state.itemsPerPage);

    // Show/hide empty state
    const emptyState = document.getElementById("empty-state");
    if (emptyState) {
        emptyState.classList.toggle("hidden", filteredActions.length > 0);
    }

    // Render desktop table
    renderDesktopTable(paginatedActions);

    // Render mobile cards
    renderMobileCards(paginatedActions);

    // Update pagination
    updatePagination(filteredActions.length, totalPages);

    // Reinitialize icons
    lucide.createIcons();
}

// Render desktop table
function renderDesktopTable(actions) {
    const tbody = document.getElementById("actions-table-body");
    if (!tbody) return;

    tbody.innerHTML = actions
        .map(
            (action) => `
        <tr class="border-b hover:bg-gray-50 transition-colors">
            <td class="px-6 py-5">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 text-white flex items-center justify-center text-sm font-medium">
                        ${getInitials(action.patient)}
                    </div>
                    <span class="font-medium">${action.patient}</span>
                </div>
            </td>
            <td class="px-6 py-5 text-gray-600">${action.type}</td>
            <td class="px-6 py-5">
                <span class="px-3 py-1 rounded-full text-xs font-medium ${getPriorityClass(
                    action.priority
                )}">
                    ${action.priority}
                </span>
            </td>
            <td class="px-6 py-5 text-gray-500 text-sm">${action.time}</td>
            <td class="px-6 py-5">
                <div class="flex items-center gap-3">
                    ${getStatusIcon(action.status)}
                    <span class="capitalize text-sm">${action.status.replace(
                        "-",
                        " "
                    )}</span>
                </div>
            </td>
            <td class="px-6 py-5">
                <select
                    class="border border-gray-200 rounded-xl px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    onchange="handleStatusChange(${action.id}, this.value)"
                >
                    <option value="pending" ${
                        action.status === "pending" ? "selected" : ""
                    }>Pending</option>
                    <option value="in-progress" ${
                        action.status === "in-progress" ? "selected" : ""
                    }>In Progress</option>
                    <option value="completed" ${
                        action.status === "completed" ? "selected" : ""
                    }>Completed</option>
                </select>
            </td>
        </tr>
    `
        )
        .join("");
}

// Render mobile cards
function renderMobileCards(actions) {
    const container = document.getElementById("actions-mobile-view");
    if (!container) return;

    container.innerHTML = actions
        .map(
            (action) => `
        <div class="border-b p-4 hover:bg-gray-50 transition-colors">
            <div class="flex items-start justify-between mb-3">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 text-white flex items-center justify-center text-sm font-medium">
                        ${getInitials(action.patient)}
                    </div>
                    <div>
                        <p class="font-medium">${action.patient}</p>
                        <p class="text-sm text-gray-500">${action.type}</p>
                    </div>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-medium ${getPriorityClass(
                    action.priority
                )}">
                    ${action.priority}
                </span>
            </div>
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-sm text-gray-500">
                    ${getStatusIcon(action.status)}
                    <span class="capitalize">${action.status.replace(
                        "-",
                        " "
                    )}</span>
                    <span>• ${action.time}</span>
                </div>
                <select
                    class="border border-gray-200 rounded-lg px-2 py-1 text-sm"
                    onchange="handleStatusChange(${action.id}, this.value)"
                >
                    <option value="pending" ${
                        action.status === "pending" ? "selected" : ""
                    }>Pending</option>
                    <option value="in-progress" ${
                        action.status === "in-progress" ? "selected" : ""
                    }>In Progress</option>
                    <option value="completed" ${
                        action.status === "completed" ? "selected" : ""
                    }>Completed</option>
                </select>
            </div>
        </div>
    `
        )
        .join("");
}

// Update pagination
function updatePagination(totalItems, totalPages) {
    // Update info text
    const infoEl = document.getElementById("pagination-info");
    if (infoEl) {
        const start = (state.currentPage - 1) * state.itemsPerPage + 1;
        const end = Math.min(
            state.currentPage * state.itemsPerPage,
            totalItems
        );
        infoEl.textContent = `Showing ${start} to ${end} of ${totalItems} results`;
    }

    // Update page numbers
    const numbersEl = document.getElementById("page-numbers");
    if (numbersEl) {
        numbersEl.innerHTML = Array.from(
            { length: totalPages },
            (_, i) => `
            <button
                class="px-3 py-1 rounded-lg text-sm transition-colors ${
                    state.currentPage === i + 1
                        ? "bg-blue-600 text-white"
                        : "hover:bg-gray-100"
                }"
                onclick="goToPage(${i + 1})"
            >
                ${i + 1}
            </button>
        `
        ).join("");
    }

    // Update prev/next buttons
    const prevBtn = document.getElementById("prev-page");
    const nextBtn = document.getElementById("next-page");

    if (prevBtn) {
        prevBtn.disabled = state.currentPage === 1;
    }
    if (nextBtn) {
        nextBtn.disabled = state.currentPage === totalPages;
    }

    // Show/hide pagination
    const paginationEl = document.getElementById("pagination");
    if (paginationEl) {
        paginationEl.classList.toggle("hidden", totalPages <= 1);
    }
}

// Handle status change
function handleStatusChange(id, newStatus) {
    const action = state.actions.find((a) => a.id === id);
    if (action) {
        action.status = newStatus;
        renderActions();
    }
}

// Go to page
function goToPage(page) {
    state.currentPage = page;
    renderActions();
}

// Helper functions
function getInitials(name) {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("");
}

function getPriorityClass(priority) {
    switch (priority) {
        case "high":
            return "bg-red-50 text-red-600";
        case "medium":
            return "bg-orange-50 text-orange-600";
        case "low":
            return "bg-green-50 text-green-600";
        default:
            return "bg-gray-50 text-gray-600";
    }
}

function getStatusIcon(status) {
    switch (status) {
        case "completed":
            return '<i data-lucide="check-circle" class="w-4 h-4 text-green-600"></i>';
        case "in-progress":
            return '<i data-lucide="activity" class="w-4 h-4 text-blue-600"></i>';
        case "pending":
            return '<i data-lucide="clock" class="w-4 h-4 text-amber-600"></i>';
        default:
            return '<i data-lucide="circle" class="w-4 h-4 text-gray-600"></i>';
    }
}

// KPI Updates
function startKPIUpdates() {
    setInterval(() => {
        state.kpi.activePatients += Math.floor(Math.random() * 2);
        state.kpi.revenue += Math.floor(Math.random() * 400);

        updateKPIDisplay();
    }, 5000);
}

function updateKPIDisplay() {
    const patientsEl = document.getElementById("active-patients-value");
    const revenueEl = document.getElementById("revenue-value");

    if (patientsEl) {
        patientsEl.textContent = state.kpi.activePatients;
    }
    if (revenueEl) {
        revenueEl.textContent = `$${state.kpi.revenue.toLocaleString()}`;
    }
}

// Refresh
function setupRefresh() {
    const refreshBtn = document.getElementById("refresh-btn");
    if (refreshBtn) {
        refreshBtn.addEventListener("click", async () => {
            const icon = refreshBtn.querySelector("i");
            icon.classList.add("animate-spin");

            await new Promise((resolve) => setTimeout(resolve, 1000));

            renderActions();
            icon.classList.remove("animate-spin");
        });
    }
}

// Chart rendering
function renderCharts() {
    renderPieChart();
    renderBarChart();
    renderLineChart();
}

function renderPieChart() {
    const svg = document.getElementById("pie-chart");
    if (!svg) return;

    const data = [30, 45, 25];
    const colors = ["#3B82F6", "#10B981", "#F59E0B"];
    const total = data.reduce((a, b) => a + b, 0);
    let cumulative = 0;

    const paths = data
        .map((value, i) => {
            const startAngle = (cumulative / total) * 2 * Math.PI;
            cumulative += value;
            const endAngle = (cumulative / total) * 2 * Math.PI;

            const x1 = 16 + 16 * Math.cos(startAngle);
            const y1 = 16 + 16 * Math.sin(startAngle);
            const x2 = 16 + 16 * Math.cos(endAngle);
            const y2 = 16 + 16 * Math.sin(endAngle);
            const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

            return `<path d="M16 16 L${x1} ${y1} A16 16 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${colors[i]}"/>`;
        })
        .join("");

    svg.innerHTML = paths;
}

function renderBarChart() {
    const container = document.getElementById("bar-chart");
    const labels = document.getElementById("bar-chart-labels");
    if (!container) return;

    const data = [40, 60, 50, 70, 30, 80, 55];
    const colors = [
        "#3B82F6",
        "#60A5FA",
        "#2563EB",
        "#3B82F6",
        "#60A5FA",
        "#2563EB",
        "#3B82F6",
    ];
    const maxVal = Math.max(...data);

    container.innerHTML = data
        .map(
            (value, i) => `
        <div
            class="flex-1 rounded-t-lg transition-all duration-300"
            style="height: ${(value / maxVal) * 100}%; background-color: ${
                colors[i]
            }"
        ></div>
    `
        )
        .join("");

    if (labels) {
        labels.innerHTML = data.map((_, i) => `<span>${i + 1}</span>`).join("");
    }
}

function renderLineChart() {
    const svg = document.getElementById("line-chart");
    const labels = document.getElementById("line-chart-labels");
    if (!svg) return;

    const data = [
        [40, 60, 50, 70, 30, 60, 55],
        [30, 90, 50, 60, 20, 70, 45],
    ];
    const colors = ["#F40B1F", "#10B981"];
    const maxVal = Math.max(...data.flat());

    const lines = data
        .map((line, idx) => {
            const points = line
                .map((v, i) => {
                    const x = (i / (line.length - 1)) * 100;
                    const y = 100 - (v / maxVal) * 100;
                    return `${x},${y}`;
                })
                .join(" ");

            return `<polyline fill="none" stroke="${colors[idx]}" stroke-width="2" points="${points}"/>`;
        })
        .join("");

    svg.innerHTML = lines;

    if (labels) {
        labels.innerHTML = data[0]
            .map((_, i) => `<span>${i + 1}</span>`)
            .join("");
    }
}
