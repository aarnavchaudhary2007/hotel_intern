import React, { useState, useEffect } from 'react';
import { X, Star, MapPin, Wifi, Coffee, Calendar, Users, Shield, Compass, Sparkles } from 'lucide-react';

const AMENITY_ICONS = {
  'Wi-Fi': Wifi,
  'Breakfast': Coffee,
  'Guided Tour': Compass,
  'Rooftop Pool': Sparkles,
  'Spa': Shield,
};

export default function HotelModal({ hotel, onClose }) {
  const { id, name, price, description, location, rating, photos, thumbnail } = hotel;
  const [activePhoto, setActivePhoto] = useState(thumbnail);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [nights, setNights] = useState(0);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Set first photo as active
  useEffect(() => {
    if (photos && photos.length > 0) {
      setActivePhoto(photos[0]);
    } else {
      setActivePhoto(thumbnail);
    }
  }, [photos, thumbnail]);

  // Calculate nights whenever check-in or check-out dates change
  useEffect(() => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = end.getTime() - start.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays > 0 ? diffDays : 0);
    } else {
      setNights(0);
    }
  }, [checkIn, checkOut]);

  // Price calculations
  const pricePerNight = parseFloat(price) || 0;
  const rawTotal = pricePerNight * nights;
  const gstTax = rawTotal * 0.18; // 18% GST for luxury hotels
  const serviceFee = nights > 0 ? 350 : 0;
  const finalTotal = rawTotal + gstTax + serviceFee;

  const handleBookSubmit = (e) => {
    e.preventDefault();
    if (nights <= 0) {
      alert('Please select valid check-in and check-out dates.');
      return;
    }
    setBookingConfirmed(true);
  };

  // Mock list of amenities based on keywords in description
  const getAmenities = () => {
    const amenities = ['Free Wi-Fi', 'Air Conditioning', 'Room Service', 'Flat Screen TV'];
    const descLower = description.toLowerCase();
    if (descLower.includes('spa')) amenities.push('Luxury Spa');
    if (descLower.includes('pool')) amenities.push('Rooftop Pool');
    if (descLower.includes('dining') || descLower.includes('cuisine') || descLower.includes('breakfast')) {
      amenities.push('Complimentary Breakfast');
    }
    if (descLower.includes('beach') || descLower.includes('views')) amenities.push('Ocean View rooms');
    if (descLower.includes('gym') || descLower.includes('fitness')) amenities.push('Fitness Center');
    return amenities;
  };

  const amenitiesList = getAmenities();
  const allPhotos = photos && photos.length > 0 ? photos : [thumbnail];

  return (
    <div className="modal-overlay" onClick={onClose} id="hotel-modal-overlay">
      <div
        className="modal-container animate-fade-in"
        onClick={(e) => e.stopPropagation()}
        id="hotel-modal-container"
      >
        <button className="modal-close-btn" onClick={onClose} id="modal-close-btn">
          <X size={20} />
        </button>

        {!bookingConfirmed ? (
          <>
            {/* Modal Left: Details & Media */}
            <div className="modal-left">
              <div className="modal-gallery-container">
                <img
                  src={activePhoto}
                  alt={name}
                  className="modal-gallery-img"
                  onError={(e) => {
                    e.target.src = thumbnail || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60';
                  }}
                />
              </div>

              {allPhotos.length > 1 && (
                <div className="gallery-thumbnail-bar">
                  {allPhotos.map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`Hotel View ${index + 1}`}
                      className={`gallery-thumb ${activePhoto === photo ? 'active' : ''}`}
                      onClick={() => setActivePhoto(photo)}
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ))}
                </div>
              )}

              <h2 className="modal-title">{name}</h2>

              <div className="modal-location">
                <MapPin size={16} />
                <span>{location}</span>
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    marginLeft: '1rem',
                    background: 'var(--accent-gold-light)',
                    color: 'var(--accent-gold)',
                    padding: '0.15rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 600,
                  }}
                >
                  <Star size={14} fill="currentColor" /> {rating ? parseFloat(rating).toFixed(1) : 'N/A'}
                </span>
              </div>

              <p className="modal-description">{description}</p>

              <div className="modal-amenities">
                <h3 className="amenities-title">Hotel Amenities</h3>
                <div className="amenities-grid">
                  {amenitiesList.map((amenity, index) => (
                    <div key={index} className="amenity-item">
                      <Sparkles size={16} style={{ color: 'var(--accent-gold)' }} />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Right: Booking Calculator */}
            <div className="modal-right">
              <div className="booking-card">
                <div className="booking-header">
                  <div>
                    <span className="booking-price">₹{parseFloat(price).toLocaleString('en-IN')}</span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}> / night</span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Instant Confirmation
                  </div>
                </div>

                <form className="booking-form" onSubmit={handleBookSubmit}>
                  <div className="booking-field">
                    <label className="filter-label">Check-In Date</label>
                    <div className="search-input-wrapper">
                      <input
                        type="date"
                        className="booking-input"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        style={{ width: '100%' }}
                        id="booking-checkin"
                      />
                    </div>
                  </div>

                  <div className="booking-field">
                    <label className="filter-label">Check-Out Date</label>
                    <div className="search-input-wrapper">
                      <input
                        type="date"
                        className="booking-input"
                        required
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        style={{ width: '100%' }}
                        id="booking-checkout"
                      />
                    </div>
                  </div>

                  <div className="booking-field">
                    <label className="filter-label">Guests</label>
                    <select
                      className="filter-select"
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      id="booking-guests"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </div>

                  {nights > 0 && (
                    <div className="price-calculation-breakdown animate-fade-in">
                      <div className="calc-row">
                        <span>₹{pricePerNight.toLocaleString('en-IN')} x {nights} nights</span>
                        <span>₹{rawTotal.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="calc-row">
                        <span>Luxury GST (18%)</span>
                        <span>₹{gstTax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                      </div>
                      <div className="calc-row">
                        <span>Service & Amenity Fee</span>
                        <span>₹{serviceFee.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="calc-row total">
                        <span>Total Cost</span>
                        <span>₹{finalTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                      </div>
                    </div>
                  )}

                  <button type="submit" className="book-btn" id="confirm-booking-btn">
                    Confirm Reservation
                  </button>
                </form>
              </div>
            </div>
          </>
        ) : (
          <div className="booking-success-container" style={{ gridColumn: 'span 2' }}>
            <div className="success-icon">✓</div>
            <h2 className="success-title">Reservation Confirmed!</h2>
            <p className="success-message">
              Thank you for booking stay at <strong>{name}</strong>.<br />
              A booking reference card and confirmation details have been sent to your email.<br />
              Your stay starts on <strong>{checkIn}</strong> and ends on <strong>{checkOut}</strong> ({nights} nights).
            </p>
            <button className="book-btn" onClick={onClose} style={{ maxWidth: '300px' }} id="close-success-btn">
              Back to Listings
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
