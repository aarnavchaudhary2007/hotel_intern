import React, { useState, useEffect, useRef } from 'react';
import { api } from './services/api';
import HotelCard from './components/HotelCard';
import HotelModal from './components/HotelModal';
import ComparisonDrawer from './components/ComparisonDrawer';
import AdminPanel from './components/AdminPanel';
import {
  Sun,
  Moon,
  Search,
  ChevronLeft,
  ChevronRight,
  Heart,
  SlidersHorizontal,
  FolderLock,
  Building,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Info,
  LogOut,
  X,
  Compass,
} from 'lucide-react';

const HERO_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1551918120-9739cb430c6d?auto=format&fit=crop&q=80&w=1200',
    title: 'Discover Sublime Luxury',
    subtitle: 'Handpicked premium stays offering unmatched comfort, design, and service.',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200',
    title: 'Experience Majestic Escapes',
    subtitle: 'From coastal retreats to urban sanctuaries, locate your dream vacation destination.',
  },
  {
    src: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=1200',
    title: 'Book Infinite Comfort',
    subtitle: 'Enjoy verified listings, gourmet amenities, and seamless interactive checkout.',
  },
];

const CITIES = [
  'Ahmedabad',
  'Bengaluru',
  'Chennai',
  'Delhi',
  'Goa',
  'Gurgaon',
  'Hyderabad',
  'Jaipur',
  'Kolkata',
  'Mumbai',
  'Noida',
  'Pune',
];

export default function App() {
  // Theme & Navigation
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [activeTab, setActiveTab] = useState('explore'); // 'explore' or 'admin'

  // Hotel listings
  const [hotels, setHotels] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filters
  const [search, setSearch] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [skip, setSkip] = useState(0);
  const limit = 12;

  // Selections & Panels
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favorites')) || []);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [compareList, setCompareList] = useState([]);
  const [activeHotelDetails, setActiveHotelDetails] = useState(null);

  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);

  // Search input debouncer ref
  const searchTimeoutRef = useRef(null);

  // Initialize theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync favorites to local storage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Scroll event for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavScrolled(true);
      } else {
        setNavScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Fetch hotels helper
  const fetchHotelsList = async (resetSkip = false) => {
    setLoading(true);
    setError(null);
    try {
      const currentSkip = resetSkip ? 0 : skip;
      if (resetSkip) setSkip(0);

      const params = {
        limit,
        skip: currentSkip,
        search: search || undefined,
        location: selectedCity || undefined,
        min_price: minPrice || undefined,
        max_price: maxPrice || undefined,
        min_rating: minRating || undefined,
        order_by: sortBy || undefined,
      };

      const response = await api.getHotels(params);
      
      if (currentSkip === 0) {
        setHotels(response.data || []);
      } else {
        setHotels((prev) => [...prev, ...(response.data || [])]);
      }
      setTotalCount(response.count || 0);
    } catch (err) {
      console.error(err);
      setError('Could not connect to the Hotel API. Please check your connection or try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Re-fetch hotels whenever filter values change
  useEffect(() => {
    fetchHotelsList(true);
  }, [selectedCity, minPrice, maxPrice, minRating, sortBy]);

  // Debounced search trigger
  const handleSearchChange = (val) => {
    setSearch(val);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      fetchHotelsList(true);
    }, 500);
  };

  // Load more pages
  const handleLoadMore = () => {
    const nextSkip = skip + limit;
    setSkip(nextSkip);
    // Trigger list fetch with next offset
    setLoading(true);
    api.getHotels({
      limit,
      skip: nextSkip,
      search: search || undefined,
      location: selectedCity || undefined,
      min_price: minPrice || undefined,
      max_price: maxPrice || undefined,
      min_rating: minRating || undefined,
      order_by: sortBy || undefined,
    }).then(response => {
      setHotels((prev) => [...prev, ...(response.data || [])]);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setError('Failed to load more hotels.');
      setLoading(false);
    });
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCity('');
    setMinPrice('');
    setMaxPrice('');
    setMinRating('');
    setSortBy('');
    setSkip(0);
  };

  // Favorites Handlers
  const handleToggleFavorite = (hotel) => {
    if (favorites.some((fav) => fav.id === hotel.id)) {
      setFavorites(favorites.filter((fav) => fav.id !== hotel.id));
    } else {
      setFavorites([...favorites, hotel]);
    }
  };

  // Compare Handlers
  const handleToggleCompare = (hotel) => {
    if (compareList.some((item) => item.id === hotel.id)) {
      setCompareList(compareList.filter((item) => item.id !== hotel.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare up to 3 hotels at a time.');
        return;
      }
      setCompareList([...compareList, hotel]);
    }
  };

  // CRUD operation callbacks
  const handleCreateHotel = async (hotelData) => {
    try {
      await api.createHotel(hotelData);
      alert('Hotel successfully added to database!');
      fetchHotelsList(true);
    } catch (err) {
      alert(`Error creating hotel: ${err.message}`);
    }
  };

  const handleUpdateHotel = async (id, hotelData) => {
    try {
      await api.updateHotel(id, hotelData);
      alert('Hotel successfully updated!');
      fetchHotelsList(true);
    } catch (err) {
      alert(`Error updating hotel: ${err.message}`);
    }
  };

  const handleDeleteHotel = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hotel?')) return;
    try {
      await api.deleteHotel(id);
      alert('Hotel successfully deleted!');
      fetchHotelsList(true);
    } catch (err) {
      alert(`Error deleting hotel: ${err.message}`);
    }
  };

  return (
    <div className="app-wrapper">
      {/* Navigation Header */}
      <nav className={`navbar glass ${navScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('explore')}>
            <Building size={28} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              GRAND HAVEN
              <span>LUXURY HOTELS</span>
            </div>
          </div>

          <div className="nav-actions">
            <button
              className={`nav-btn ${activeTab === 'explore' ? 'primary' : 'secondary'}`}
              onClick={() => setActiveTab('explore')}
              id="nav-explore-btn"
            >
              Explore
            </button>

            <button
              className={`nav-btn ${activeTab === 'admin' ? 'primary' : 'secondary'}`}
              onClick={() => setActiveTab('admin')}
              id="nav-admin-btn"
            >
              <FolderLock size={16} /> Admin Portal
            </button>

            <button
              className="nav-btn secondary"
              onClick={() => setIsWishlistOpen(true)}
              id="nav-wishlist-btn"
            >
              <Heart size={16} fill={favorites.length > 0 ? 'currentColor' : 'none'} style={favorites.length > 0 ? { color: 'var(--accent-red)' } : {}} />
              Wishlist ({favorites.length})
            </button>

            <button
              className="theme-toggle-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              title="Toggle Theme"
              id="theme-toggle-btn"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {activeTab === 'explore' ? (
        <>
          {/* Hero Slider */}
          <section className="hero-slider">
            {HERO_IMAGES.map((slide, index) => (
              <div
                key={index}
                className={`slide ${index === currentSlide ? 'active' : ''}`}
              >
                <img src={slide.src} alt={slide.title} className="slide-img" />
                <div className="slide-content">
                  <h1 className="slide-title">{slide.title}</h1>
                  <p className="slide-subtitle">{slide.subtitle}</p>
                  <button
                    className="hero-btn"
                    onClick={() => {
                      document.getElementById('listings-container').scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Start Booking <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            ))}

            <button
              className="slider-control prev"
              onClick={() =>
                setCurrentSlide((currentSlide - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)
              }
            >
              <ChevronLeft size={24} />
            </button>
            <button
              className="slider-control next"
              onClick={() => setCurrentSlide((currentSlide + 1) % HERO_IMAGES.length)}
            >
              <ChevronRight size={24} />
            </button>
          </section>

          {/* Location Badges Bar */}
          <div className="location-filter-bar">
            <div className="location-badges-container">
              <button
                className={`location-badge ${selectedCity === '' ? 'active' : ''}`}
                onClick={() => setSelectedCity('')}
                id="city-badge-all"
              >
                All Cities
              </button>
              {CITIES.map((city) => (
                <button
                  key={city}
                  className={`location-badge ${selectedCity === city ? 'active' : ''}`}
                  onClick={() => setSelectedCity(city)}
                  id={`city-badge-${city.toLowerCase()}`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Advanced Filters */}
          <div className="container" id="listings-container">
            <section className="filters-section">
              <div className="filter-grid">
                <div className="filter-group">
                  <label className="filter-label">Search Hotels</label>
                  <div className="search-input-wrapper">
                    <Search className="search-icon" size={18} />
                    <input
                      type="text"
                      className="search-input"
                      value={search}
                      onChange={(e) => handleSearchChange(e.target.value)}
                      placeholder="Search by hotel name or location details..."
                      id="search-input"
                    />
                  </div>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Price Range (Min - Max)</label>
                  <div className="price-range-inputs">
                    <input
                      type="number"
                      placeholder="Min ₹"
                      className="price-range-input"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      min="0"
                      id="price-min"
                    />
                    <span style={{ color: 'var(--text-muted)' }}>-</span>
                    <input
                      type="number"
                      placeholder="Max ₹"
                      className="price-range-input"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      min="0"
                      id="price-max"
                    />
                  </div>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Rating</label>
                  <select
                    className="filter-select"
                    value={minRating}
                    onChange={(e) => setMinRating(e.target.value)}
                    id="rating-filter"
                  >
                    <option value="">Any Rating</option>
                    <option value="4.5">⭐ 4.5 & above</option>
                    <option value="4.0">⭐ 4.0 & above</option>
                    <option value="3.5">⭐ 3.5 & above</option>
                    <option value="3.0">⭐ 3.0 & above</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Sort By</label>
                  <select
                    className="filter-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    id="sort-filter"
                  >
                    <option value="">Featured</option>
                    <option value="-rating">Highest Rated</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </div>
              </div>

              {(search || selectedCity || minPrice || maxPrice || minRating || sortBy) && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    marginTop: '1.25rem',
                  }}
                >
                  <button
                    className="nav-btn secondary"
                    onClick={handleResetFilters}
                    style={{ fontSize: '0.85rem', gap: '0.35rem', padding: '0.4rem 0.85rem' }}
                    id="reset-filters-btn"
                  >
                    <RotateCcw size={14} /> Reset Filters
                  </button>
                </div>
              )}
            </section>

            {/* Listings Grid */}
            <div className="listings-header">
              <div className="listings-count">
                Showing <span>{hotels.length}</span> of <span>{totalCount}</span> properties
              </div>
            </div>

            {loading && hotels.length === 0 ? (
              <div className="state-container">
                <div className="spinner"></div>
                <h3 className="state-title">Loading Hotels</h3>
                <p className="state-desc">Fetching premium destinations matching your preferences...</p>
              </div>
            ) : error ? (
              <div className="state-container">
                <Info size={40} style={{ color: 'var(--accent-red)', marginBottom: '1rem' }} />
                <h3 className="state-title">Connection Error</h3>
                <p className="state-desc">{error}</p>
                <button
                  className="nav-btn primary"
                  onClick={() => fetchHotelsList(true)}
                  style={{ marginTop: '1.5rem' }}
                  id="retry-fetch-btn"
                >
                  Retry Connection
                </button>
              </div>
            ) : hotels.length === 0 ? (
              <div className="state-container">
                <Info size={40} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                <h3 className="state-title">No Stays Found</h3>
                <p className="state-desc">
                  We couldn't find any hotels matching your criteria. Try adjusting your price or rating parameters.
                </p>
                <button
                  className="nav-btn primary"
                  onClick={handleResetFilters}
                  style={{ marginTop: '1.5rem' }}
                  id="empty-reset-btn"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="hotel-grid">
                  {hotels.map((hotel) => (
                    <HotelCard
                      key={hotel.id}
                      hotel={hotel}
                      onViewDetails={setActiveHotelDetails}
                      isFavorite={favorites.some((fav) => fav.id === hotel.id)}
                      onToggleFavorite={handleToggleFavorite}
                      isInCompare={compareList.some((item) => item.id === hotel.id)}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>

                {hotels.length < totalCount && (
                  <div className="flex-center" style={{ marginBottom: '5rem' }}>
                    <button
                      className="nav-btn primary"
                      style={{ padding: '0.85rem 2.5rem', borderRadius: 'var(--radius-full)' }}
                      onClick={handleLoadMore}
                      disabled={loading}
                      id="load-more-btn"
                    >
                      {loading ? 'Loading...' : 'Load More Stays'}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </>
      ) : (
        /* Admin CRUD View */
        <div className="container" style={{ marginBottom: '5rem' }}>
          <div
            style={{
              marginTop: '2.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid var(--border-color)',
              paddingBottom: '1rem',
            }}
          >
            <div>
              <h2 className="slide-title" style={{ fontSize: '2.25rem', color: 'var(--text-primary)' }}>
                Database Control Center
              </h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Create, update, and manage listings in the Demo Hotels database repository.
              </p>
            </div>
            <button
              className="nav-btn secondary"
              onClick={() => setActiveTab('explore')}
              style={{ gap: '0.5rem' }}
              id="admin-exit-btn"
            >
              <LogOut size={16} /> Exit Panel
            </button>
          </div>

          <AdminPanel
            hotels={hotels}
            onCreateHotel={handleCreateHotel}
            onUpdateHotel={handleUpdateHotel}
            onDeleteHotel={handleDeleteHotel}
          />
        </div>
      )}

      {/* Booking Details Modal */}
      {activeHotelDetails && (
        <HotelModal
          hotel={activeHotelDetails}
          onClose={() => setActiveHotelDetails(null)}
        />
      )}

      {/* Wishlist Drawer Panel */}
      <div className={`wishlist-drawer ${isWishlistOpen ? 'open' : ''}`} id="wishlist-drawer">
        <div className="drawer-header">
          <h3 className="drawer-title">Wishlisted Stays</h3>
          <X
            className="drawer-close"
            onClick={() => setIsWishlistOpen(false)}
            size={24}
            id="wishlist-drawer-close"
          />
        </div>

        <div className="wishlist-list">
          {favorites.map((hotel) => (
            <div key={hotel.id} className="wishlist-item" id={`wish-item-${hotel.id}`}>
              <img
                src={hotel.thumbnail}
                alt={hotel.name}
                className="wish-thumb"
              />
              <div className="wish-info">
                <span className="wish-name">{hotel.name}</span>
                <span className="wish-price">₹{parseFloat(hotel.price).toLocaleString('en-IN')}</span>
              </div>
              <button
                className="card-btn primary"
                style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}
                onClick={() => {
                  setIsWishlistOpen(false);
                  setActiveHotelDetails(hotel);
                }}
                id={`wish-view-${hotel.id}`}
              >
                Book
              </button>
              <X
                size={18}
                className="wish-remove-btn"
                onClick={() => handleToggleFavorite(hotel)}
                id={`wish-remove-${hotel.id}`}
              />
            </div>
          ))}

          {favorites.length === 0 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '60%',
                color: 'var(--text-muted)',
                gap: '1rem',
              }}
            >
              <Heart size={48} />
              <span>Your wishlist is empty.</span>
            </div>
          )}
        </div>
      </div>

      {/* Comparison Drawer Bottom Overlay */}
      <ComparisonDrawer
        selectedHotels={compareList}
        onRemove={handleToggleCompare}
        onClear={() => setCompareList([])}
      />

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
          padding: '3rem 0',
          textAlign: 'center',
          color: 'var(--text-muted)',
        }}
      >
        <div className="container">
          <div
            className="logo"
            style={{ justifyContent: 'center', marginBottom: '1rem', pointerEvents: 'none' }}
          >
            <Building size={24} /> GRAND HAVEN
          </div>
          <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            &copy; 2026 Grand Haven Hotels Booking System. Powered by Demo Hotels API.
          </p>
          <p style={{ fontSize: '0.8rem' }}>
            Handcrafted with Premium Vanilla CSS and React.
          </p>
        </div>
      </footer>
    </div>
  );
}
