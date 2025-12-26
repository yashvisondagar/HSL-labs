# HSL Labs Dashboard

A responsive healthcare laboratory management dashboard built with Laravel Blade, Tailwind CSS, and vanilla JavaScript.

## 🚀 Live Demo

**Dashboard URL:** `http://localhost:8000`

## 📋 Project Overview

This dashboard provides a comprehensive view of daily laboratory operations including:

-   Real-time KPI metrics (Active Patients, Pending Disclosures, Inventory Alerts, Revenue)
-   Interactive data visualizations (Pie, Bar, and Line charts)
-   Action items management with filtering, search, and pagination
-   Fully responsive design optimized for desktop, tablet, and mobile devices

## 🛠️ Technology Stack

-   **Backend:** Laravel 10.x
-   **Frontend:** Laravel Blade Templates
-   **Styling:** Tailwind CSS (via CDN)
-   **JavaScript:** Vanilla JavaScript (ES6+)
-   **Icons:** Lucide Icons

## 📁 Project Structure

```
hsl-dashboard/
├── resources/
│   ├── views/
│   │   ├── layouts/
│   │   │   └── app.blade.php
│   │   ├── components/
│   │   │   ├── header.blade.php
│   │   │   ├── mobile-menu.blade.php
│   │   │   ├── kpi-card.blade.php
│   │   │   ├── chart-widget.blade.php
│   │   │   ├── analytics-card.blade.php
│   │   │   ├── action-table.blade.php
│   │   │   ├── action-mobile.blade.php
│   │   │   └── bottom-nav.blade.php
│   │   └── dashboard.blade.php
│   └── js/
│       └── dashboard.js
├── public/
│   └── js/
│       └── dashboard.js
├── design/
│   ├── wireframes/
│   └── hifi/
├── README.md
└── RATIONALE.md
```

## 🚀 Installation & Setup

### Prerequisites

-   PHP >= 8.1
-   Composer
-   Node.js & NPM

### Installation Steps

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd hsl-dashboard
```

2. **Install PHP dependencies**

```bash
composer install
```

3. **Install Node dependencies**

```bash
npm install
```

4. **Environment setup**

```bash
cp .env.example .env
php artisan key:generate
```

5. **Copy JavaScript file**

```bash
cp resources/js/dashboard.js public/js/dashboard.js
```

6. **Start the development server**

```bash
php artisan serve
```

7. **Access the dashboard**
   Open your browser and navigate to: `http://localhost:8000`

## ✨ Features

### Dashboard Features

-   **Real-time KPI Updates:** Auto-refreshing metrics every 5 seconds
-   **Interactive Charts:** Pie, Bar, and Line charts with smooth animations
-   **Advanced Filtering:** Filter actions by status (All, Pending, In Progress, Completed)
-   **Search Functionality:** Search patients and action types in real-time
-   **Pagination:** Navigate through large datasets efficiently
-   **Status Management:** Update action item statuses with dropdown selectors

### Responsive Design

-   **Desktop (≥1024px):** Full sidebar navigation and expanded table view
-   **Tablet (768-1023px):** Optimized layout with touch-friendly controls
-   **Mobile (<768px):**
    -   Collapsible hamburger menu
    -   Card-based action item layout
    -   Bottom navigation bar
    -   Touch-optimized interactions

## 🎨 Design Files

All design assets are located in the `/design` directory:

### Wireframes

-   `design/wireframes/desktop-wireframe.png`
-   `design/wireframes/tablet-wireframe.png`
-   `design/wireframes/mobile-wireframe.png`

### High-Fidelity Designs

-   `design/hifi/desktop-hifi.png`
-   `design/hifi/tablet-hifi.png`
-   `design/hifi/mobile-hifi.png`

## 📱 Responsive Breakpoints

```css
Mobile:  < 768px
Tablet:  768px - 1023px
Desktop: ≥ 1024px
```

## 🧩 Component Architecture

### Blade Components

All reusable UI components are in `resources/views/components/`:

-   **header.blade.php:** Top navigation with search and notifications
-   **mobile-menu.blade.php:** Slide-out navigation menu
-   **kpi-card.blade.php:** Metric display cards with icons
-   **chart-widget.blade.php:** Configurable chart component
-   **action-table.blade.php:** Desktop table view
-   **action-mobile.blade.php:** Mobile card view
-   **bottom-nav.blade.php:** Mobile bottom navigation

### JavaScript Modules

The `dashboard.js` file handles:

-   State management
-   Event listeners
-   DOM manipulation
-   Chart rendering
-   Pagination logic
-   Search and filtering

## 🔧 Customization

### Modifying Data

Edit the `state.actions` array in `public/js/dashboard.js` to add/modify action items.

### Styling

Tailwind utility classes are used throughout. Modify classes directly in Blade templates.

### Adding New Charts

Use the `chart-widget.blade.php` component with types: `pie`, `bar`, or `line`.

## 📊 Data Flow

```
User Interaction → Event Listener → State Update → Re-render → DOM Update
```

All data is managed in the `state` object in `dashboard.js` and rendered reactively.

## 🐛 Known Limitations

-   Charts use inline SVG rendering (no external library dependencies)
-   Data is currently client-side only (no backend API integration)
-   Real-time updates simulate data changes (not connected to live data source)

## 🔜 Future Enhancements

-   Backend API integration for real data
-   User authentication
-   Advanced analytics
-   Export functionality for reports
-   Notification system

## 📝 Browser Support

-   Chrome (latest)
-   Firefox (latest)
-   Safari (latest)
-   Edge (latest)

## 📄 License

This project is for assignment purposes.

## 👤 Author

**Your Name**

-   Email: your.email@example.com
-   GitHub: @yourusername
