import React from 'react';
import { Star, MapPin, Heart, Plus, Minus, Trash2, Edit } from 'lucide-react';

export default function HotelCard({
  hotel,
  onViewDetails,
  isFavorite,
  onToggleFavorite,
  isInCompare,
  onToggleCompare,
  isAdmin,
  onEdit,
  onDelete,
}) {
  const { id, name, price, thumbnail, rating, location, description } = hotel;

  // Format price with thousands separators
  const formattedPrice = parseFloat(price).toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });

  return (
    <div className="hotel-card animate-fade-in" id={`hotel-card-${id}`}>
      <div className="card-img-wrapper">
        <img
          src={thumbnail || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60'}
          alt={name}
          className="card-img"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60';
          }}
        />
        <button
          className={`wishlist-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(hotel);
          }}
          title={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
          id={`wishlist-btn-${id}`}
        >
          <Heart fill={isFavorite ? 'currentColor' : 'none'} size={20} />
        </button>
        <div className="card-badge">{location}</div>
      </div>

      <div className="card-content">
        <div className="card-header-info">
          <h3 className="card-title">{name}</h3>
          <div className="rating-badge">
            <Star size={14} fill="currentColor" />
            <span>{rating ? parseFloat(rating).toFixed(1) : 'N/A'}</span>
          </div>
        </div>

        <div className="card-location">
          <MapPin size={14} />
          <span>{location}</span>
        </div>

        <p className="card-description">{description}</p>

        <div className="card-footer">
          <div className="price-display">
            <span className="price-amount">₹{formattedPrice}</span>
            <span className="price-label">per night</span>
          </div>

          <div className="card-actions">
            <button
              className={`card-btn secondary ${isInCompare ? 'active' : ''}`}
              onClick={() => onToggleCompare(hotel)}
              title="Compare Hotel"
              id={`compare-btn-${id}`}
              style={isInCompare ? { borderColor: 'var(--accent-gold)', color: 'var(--accent-gold)' } : {}}
            >
              {isInCompare ? 'Comparing' : 'Compare'}
            </button>
            <button
              className="card-btn primary"
              onClick={() => onViewDetails(hotel)}
              id={`view-btn-${id}`}
            >
              View details
            </button>
          </div>
        </div>

        {isAdmin && (
          <div
            className="admin-actions"
            style={{
              display: 'flex',
              gap: '0.5rem',
              marginTop: '1rem',
              paddingTop: '0.75rem',
              borderTop: '1px dashed var(--border-color)',
            }}
          >
            <button
              className="card-btn secondary"
              onClick={() => onEdit(hotel)}
              style={{ flexGrow: 1, gap: '0.25rem' }}
              id={`admin-edit-${id}`}
            >
              <Edit size={14} /> Edit
            </button>
            <button
              className="card-btn secondary"
              onClick={() => onDelete(id)}
              style={{ flexGrow: 1, gap: '0.25rem', color: 'var(--accent-red)', borderColor: 'rgba(225, 29, 72, 0.2)' }}
              id={`admin-delete-${id}`}
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
