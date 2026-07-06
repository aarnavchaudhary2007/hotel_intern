import React, { useState } from 'react';
import { X, ArrowRight, BarChart3, Star, Check } from 'lucide-react';

export default function ComparisonDrawer({
  selectedHotels,
  onRemove,
  onClear,
}) {
  const [showMatrix, setShowMatrix] = useState(false);

  if (selectedHotels.length === 0) return null;

  return (
    <>
      <div className={`comparison-drawer open`} id="comparison-drawer">
        <div className="compare-container">
          <div className="compare-left">
            <h4 className="compare-title">Compare Hotels</h4>
            <span className="compare-count">
              {selectedHotels.length} of 3 selected
            </span>
          </div>

          <div className="compare-items">
            {selectedHotels.map((hotel) => (
              <div key={hotel.id} className="compare-slot animate-fade-in" id={`compare-slot-${hotel.id}`}>
                <img
                  src={hotel.thumbnail}
                  alt={hotel.name}
                  className="compare-slot-thumb"
                />
                <span style={{ fontWeight: 500 }}>
                  {hotel.name.length > 20 ? `${hotel.name.slice(0, 20)}...` : hotel.name}
                </span>
                <X
                  size={16}
                  className="compare-slot-remove"
                  onClick={() => onRemove(hotel)}
                  id={`remove-compare-${hotel.id}`}
                />
              </div>
            ))}

            {Array.from({ length: 3 - selectedHotels.length }).map((_, i) => (
              <div
                key={i}
                className="compare-slot"
                style={{
                  borderStyle: 'dashed',
                  opacity: 0.5,
                  background: 'none',
                }}
              >
                <span style={{ color: 'var(--text-muted)' }}>Empty Slot</span>
              </div>
            ))}
          </div>

          <div className="compare-actions">
            <button
              className="card-btn secondary"
              onClick={onClear}
              id="clear-compare-btn"
            >
              Clear All
            </button>
            <button
              className="card-btn primary"
              disabled={selectedHotels.length < 2}
              onClick={() => setShowMatrix(true)}
              style={
                selectedHotels.length < 2
                  ? { opacity: 0.5, cursor: 'not-allowed' }
                  : {}
              }
              id="start-compare-btn"
            >
              <BarChart3 size={16} /> Compare Now
            </button>
          </div>
        </div>
      </div>

      {showMatrix && (
        <div className="modal-overlay" onClick={() => setShowMatrix(false)} id="compare-matrix-overlay">
          <div
            className="modal-container animate-fade-in"
            style={{
              display: 'block',
              maxWidth: '1200px',
              padding: '2.5rem',
              overflowY: 'auto',
            }}
            onClick={(e) => e.stopPropagation()}
            id="compare-matrix-container"
          >
            <button
              className="modal-close-btn"
              onClick={() => setShowMatrix(false)}
              id="close-matrix-btn"
            >
              <X size={20} />
            </button>

            <h2
              className="modal-title"
              style={{
                fontFamily: 'var(--font-accent)',
                marginBottom: '2rem',
                textAlign: 'center',
              }}
            >
              Hotel Comparison Matrix
            </h2>

            <div
              className="compare-matrix"
              style={{ '--cols': selectedHotels.length }}
            >
              {selectedHotels.map((hotel) => (
                <div key={hotel.id} className="matrix-header-cell" id={`matrix-col-${hotel.id}`}>
                  <img
                    src={hotel.thumbnail}
                    alt={hotel.name}
                    className="matrix-thumb"
                  />
                  <h3
                    style={{
                      fontFamily: 'var(--font-accent)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      marginTop: '0.5rem',
                    }}
                  >
                    {hotel.name}
                  </h3>
                </div>
              ))}

              {/* Price comparison row */}
              {selectedHotels.map((hotel) => (
                <div key={`price-${hotel.id}`} className="matrix-cell">
                  <span className="matrix-label">Price per night</span>
                  <span className="matrix-value" style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', fontWeight: 800 }}>
                    ₹{parseFloat(hotel.price).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}

              {/* Rating comparison row */}
              {selectedHotels.map((hotel) => (
                <div key={`rating-${hotel.id}`} className="matrix-cell">
                  <span className="matrix-label">User Rating</span>
                  <span
                    className="matrix-value"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 700 }}
                  >
                    <Star size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                    {hotel.rating ? parseFloat(hotel.rating).toFixed(1) : 'N/A'} / 5.0
                  </span>
                </div>
              ))}

              {/* Location comparison row */}
              {selectedHotels.map((hotel) => (
                <div key={`location-${hotel.id}`} className="matrix-cell">
                  <span className="matrix-label">Location / City</span>
                  <span className="matrix-value">{hotel.location}</span>
                </div>
              ))}

              {/* Description comparison row */}
              {selectedHotels.map((hotel) => (
                <div key={`desc-${hotel.id}`} className="matrix-cell">
                  <span className="matrix-label">Description & Vibe</span>
                  <span
                    className="matrix-value"
                    style={{
                      fontSize: '0.9rem',
                      lineHeight: '1.5',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {hotel.description}
                  </span>
                </div>
              ))}

              {/* Feature/Amenities comparison row */}
              {selectedHotels.map((hotel) => {
                const descLower = hotel.description.toLowerCase();
                const features = [];
                if (descLower.includes('spa')) features.push('Spa Service');
                if (descLower.includes('pool')) features.push('Rooftop Pool');
                if (descLower.includes('dining') || descLower.includes('breakfast')) features.push('Gourmet Dining');
                if (descLower.includes('beach')) features.push('Beachfront');
                if (features.length === 0) features.push('Standard Amenities');

                return (
                  <div key={`features-${hotel.id}`} className="matrix-cell">
                    <span className="matrix-label">Key Highlights</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.25rem' }}>
                      {features.map((feat, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.85rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <Check size={14} style={{ color: 'var(--accent-green)' }} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
