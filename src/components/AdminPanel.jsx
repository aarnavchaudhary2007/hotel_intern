import React, { useState } from 'react';
import { Plus, Edit3, Trash2, X, AlertCircle } from 'lucide-react';

export default function AdminPanel({
  hotels,
  onCreateHotel,
  onUpdateHotel,
  onDeleteHotel,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [name, setName] = useState('');
  const [location, setLocation] = useState('Mumbai');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('4.0');
  const [thumbnail, setThumbnail] = useState('');
  const [description, setDescription] = useState('');
  const [photosInput, setPhotosInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const locations = [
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

  const handleEditClick = (hotel) => {
    setIsEditing(true);
    setEditingId(hotel.id);
    setName(hotel.name);
    setLocation(hotel.location);
    setPrice(hotel.price);
    setRating(hotel.rating);
    setThumbnail(hotel.thumbnail);
    setDescription(hotel.description);
    setPhotosInput(hotel.photos ? hotel.photos.join(', ') : '');
    setErrorMsg('');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingId(null);
    clearForm();
  };

  const clearForm = () => {
    setName('');
    setLocation('Mumbai');
    setPrice('');
    setRating('4.0');
    setThumbnail('');
    setDescription('');
    setPhotosInput('');
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price || !description || !thumbnail) {
      setErrorMsg('Please fill in all required fields (Name, Price, Description, Thumbnail).');
      return;
    }

    const photosArray = photosInput
      ? photosInput.split(',').map((url) => url.trim()).filter((url) => url !== '')
      : [thumbnail];

    const hotelData = {
      name,
      location,
      price: parseFloat(price).toFixed(2),
      rating: parseFloat(rating),
      thumbnail,
      description,
      photos: photosArray,
    };

    if (isEditing && editingId) {
      onUpdateHotel(editingId, hotelData);
      setIsEditing(false);
      setEditingId(null);
    } else {
      onCreateHotel(hotelData);
    }

    clearForm();
  };

  return (
    <div className="admin-portal-container animate-fade-in" id="admin-portal">
      {/* Left Column: Form */}
      <div className="admin-sidebar">
        <h3 className="drawer-title" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {isEditing ? <Edit3 size={20} /> : <Plus size={20} />}
          {isEditing ? 'Edit Hotel Details' : 'Add New Hotel'}
        </h3>

        {errorMsg && (
          <div
            style={{
              background: 'rgba(225, 29, 72, 0.1)',
              color: 'var(--accent-red)',
              padding: '0.75rem',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '1rem',
              fontSize: '0.85rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <AlertCircle size={16} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-form">
          <div className="admin-input-group">
            <label className="filter-label">Hotel Name *</label>
            <input
              type="text"
              className="admin-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Hotel Grand Splendor"
              id="admin-form-name"
            />
          </div>

          <div className="admin-input-group">
            <label className="filter-label">Location (City) *</label>
            <select
              className="filter-select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              id="admin-form-location"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-input-group">
            <label className="filter-label">Price per night (₹) *</label>
            <input
              type="number"
              className="admin-input"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 4500"
              min="1"
              id="admin-form-price"
            />
          </div>

          <div className="admin-input-group">
            <label className="filter-label">Rating (0.0 to 5.0)</label>
            <select
              className="filter-select"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              id="admin-form-rating"
            >
              {Array.from({ length: 41 }).map((_, i) => {
                const val = (1.0 + i * 0.1).toFixed(1);
                if (parseFloat(val) <= 5.0) {
                  return (
                    <option key={val} value={val}>
                      {val}
                    </option>
                  );
                }
                return null;
              })}
            </select>
          </div>

          <div className="admin-input-group">
            <label className="filter-label">Thumbnail Image URL *</label>
            <input
              type="url"
              className="admin-input"
              value={thumbnail}
              onChange={(e) => setThumbnail(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              id="admin-form-thumbnail"
            />
          </div>

          <div className="admin-input-group">
            <label className="filter-label">Hotel Description *</label>
            <textarea
              className="admin-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the hotel's style, location, views, and key features..."
              id="admin-form-description"
            />
          </div>

          <div className="admin-input-group">
            <label className="filter-label">Additional Photos (Comma-separated URLs)</label>
            <textarea
              className="admin-textarea"
              value={photosInput}
              onChange={(e) => setPhotosInput(e.target.value)}
              placeholder="https://image1.com, https://image2.com..."
              id="admin-form-photos"
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            {isEditing && (
              <button
                type="button"
                className="card-btn secondary"
                onClick={handleCancel}
                style={{ flexGrow: 1 }}
                id="admin-form-cancel"
              >
                Cancel
              </button>
            )}
            <button type="submit" className="card-btn primary" style={{ flexGrow: 1 }} id="admin-form-submit">
              {isEditing ? 'Save Changes' : 'Create Hotel'}
            </button>
          </div>
        </form>
      </div>

      {/* Right Column: Hotel Directory */}
      <div className="admin-main">
        <h3 className="drawer-title" style={{ marginBottom: '1.5rem' }}>
          Hotel Directory Directory
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', maxHeight: '70vh', overflowY: 'auto' }}>
          {hotels.map((hotel) => (
            <div key={hotel.id} className="admin-hotel-list-item" id={`admin-list-item-${hotel.id}`}>
              <div className="admin-item-left">
                <img
                  src={hotel.thumbnail}
                  alt={hotel.name}
                  className="admin-item-thumb"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=100&auto=format&fit=crop&q=60';
                  }}
                />
                <div className="admin-item-info">
                  <span className="admin-item-name">{hotel.name}</span>
                  <span className="admin-item-meta">
                    {hotel.location} • ₹{parseFloat(hotel.price).toLocaleString('en-IN')} / night • ⭐{hotel.rating}
                  </span>
                </div>
              </div>

              <div className="admin-item-actions">
                <button
                  className="card-btn secondary"
                  style={{ padding: '0.5rem' }}
                  onClick={() => handleEditClick(hotel)}
                  title="Edit Hotel"
                  id={`admin-edit-action-${hotel.id}`}
                >
                  <Edit3 size={16} />
                </button>
                <button
                  className="card-btn secondary"
                  style={{ padding: '0.5rem', color: 'var(--accent-red)', borderColor: 'rgba(225, 29, 72, 0.2)' }}
                  onClick={() => onDeleteHotel(hotel.id)}
                  title="Delete Hotel"
                  id={`admin-delete-action-${hotel.id}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}

          {hotels.length === 0 && (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              No hotels registered in database.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
