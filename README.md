# Grand Haven | Premium Hotel Search & Booking Portal

Grand Haven is a premium, interactive single-page hotel search and booking application built using **React**, **Vite**, and **Vanilla CSS**. The portal integrates with a live Django REST Framework Hotel API to support real-time searches, location queries, complex filtering (price, rating, sorting), booking simulation, hotel comparison, wishlisting, and full admin CRUD capabilities.

## 🏨 Live API Services Integration
The portal integrates with the following endpoint services:
* **API Documentation**: [Hotel Search API Playground](https://demohotelsapi.pythonanywhere.com/)
* **Endpoints Used**:
  - `GET /hotels/`: Fetch, filter, paginate, and sort hotels.
  - `GET /hotels/<id>/`: Retrieve specific hotel data.
  - `POST /hotels/`: Add a hotel to the registry.
  - `PUT /hotels/<id>/`: Update a hotel's fields.
  - `DELETE /hotels/<id>/`: Remove a hotel from the registry.

---

## ✨ Features

### 1. Interactive Luxury Hero Section
- Auto-sliding carousel featuring high-resolution luxury resort images.
- Interactive CTA linking directly to search results with smooth scrolling transitions.

### 2. Location Filtering (Badges)
- One-click filtering using styled quick-badges for 12 major cities: *Ahmedabad, Bengaluru, Chennai, Delhi, Goa, Gurgaon, Hyderabad, Jaipur, Kolkata, Mumbai, Noida, and Pune*.

### 3. Advanced Filtering & Search
- **Live Search**: Debounced search checking hotel names and location details.
- **Price Range Inputs**: Limit results by minimum and maximum night rates (interacts directly with the API range parameters).
- **Star Rating Selection**: Filter stays by rating criteria (3.0+, 3.5+, 4.0+, 4.5+).
- **Sorting Criteria**: Sort properties by rating (highest-to-lowest), price (ascending/descending), and alphabetically.
- **Lazy Loading**: "Load More" pagination integration with API skip offsets.

### 4. Interactive Detail Modals
- **Sliding Image Gallery**: Displays all high-quality hotel images.
- **Live Booking Calculator**: User inputs check-in/out dates and guest counts to calculate total pricing including tax breakdowns (18% Luxury GST and service fees) dynamically.
- **Checkout Simulation**: Interactive booking flow with premium animations for success confirmations.

### 5. Wishlist Drawer Panel
- Quick-toggle favorite heart icon saving properties in `localStorage`.
- Sliding side drawer panel to view wishlisted items with quick-checkout linkages.

### 6. Comparison Matrix Drawer
- Bottom panel slots allowing users to select up to 3 hotels for side-by-side comparison.
- Full screen comparison grid comparing prices, ratings, locations, descriptions, and amenities.

### 7. Database CRUD Control Center (Admin Portal)
- Dedicated tab to perform database management operations.
- **Create**: Add a hotel using form validation (automatic photo array builder from comma-separated URL lists).
- **Update**: Edit details for any registered hotel.
- **Delete**: Safely delete properties with confirmation checks.

---

## 🛠️ Technology Stack
* **Framework**: React 19 (Vite)
* **Styling**: Vanilla CSS (CSS variables, fluid grids, flexbox, glassmorphism, native custom animations)
* **Iconography**: Lucide React
* **State Management**: React Hooks (useState, useEffect, useRef) with LocalStorage sync

---

## 🚀 Running Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
1. Clone the project repository.
2. Open terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the local dev server:
   ```bash
   npm run dev
   ```
5. Build the production package:
   ```bash
   npm run build
   ```
