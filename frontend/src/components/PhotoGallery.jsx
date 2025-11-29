import React, { useState } from 'react';
import { Upload, X, Heart } from 'lucide-react';
import './PhotoGallery.css';

const PhotoGallery = () => {
  const [photos, setPhotos] = useState([
    { id: 1, url: null, caption: 'Our First Moment' },
    { id: 2, url: null, caption: 'Beautiful Memory' },
    { id: 3, url: null, caption: 'Forever Together' },
    { id: 4, url: null, caption: 'Special Day' },
    { id: 5, url: null, caption: 'Precious Time' },
    { id: 6, url: null, caption: 'Loving You' },
  ]);

  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const handlePhotoUpload = (id, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(photos.map(photo => 
          photo.id === id ? { ...photo, url: reader.result } : photo
        ));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (id) => {
    setPhotos(photos.map(photo => 
      photo.id === id ? { ...photo, url: null } : photo
    ));
  };

  return (
    <div className="photo-gallery">
      <div className="gallery-header">
        <Heart size={20} fill="#ff4d6d" stroke="#ff4d6d" />
        <h3>Our Precious Memories</h3>
        <Heart size={20} fill="#ff4d6d" stroke="#ff4d6d" />
      </div>
      
      <div className="gallery-grid">
        {photos.map((photo) => (
          <div key={photo.id} className="photo-slot">
            {photo.url ? (
              <div className="photo-preview">
                <img 
                  src={photo.url} 
                  alt={photo.caption} 
                  onClick={() => setSelectedPhoto(photo)}
                />
                <button 
                  className="remove-photo" 
                  onClick={() => removePhoto(photo.id)}
                >
                  <X size={16} />
                </button>
                <div className="photo-caption">{photo.caption}</div>
              </div>
            ) : (
              <label className="photo-upload">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => handlePhotoUpload(photo.id, e)}
                  style={{ display: 'none' }}
                />
                <Upload size={28} />
                <span>Add Photo</span>
                <div className="upload-caption">{photo.caption}</div>
              </label>
            )}
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <div className="photo-modal" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setSelectedPhoto(null)}>
              <X size={24} />
            </button>
            <img src={selectedPhoto.url} alt={selectedPhoto.caption} />
            <p className="modal-caption">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
