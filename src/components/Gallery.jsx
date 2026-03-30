import { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [images, setImages] = useState([
    { 
      id: 1, 
      src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=800&q=80', 
      alt: 'Sunset over the ocean' 
    },
    { 
      id: 2, 
      src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80', 
      alt: 'Golden field at sunset' 
    },
    { 
      id: 3, 
      src: 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=800&q=80', 
      alt: 'Camera in hands' 
    },
    { 
      id: 4, 
      src: 'https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=80', 
      alt: 'Photo memories' 
    },
    { 
      id: 5, 
      src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=800&q=80', 
      alt: 'Food photography' 
    },
    { 
      id: 6, 
      src: 'https://images.unsplash.com/photo-1425315283416-2acc50323ee6?auto=format&fit=crop&w=800&q=80', 
      alt: 'Coffee and camera' 
    },
  ]);

  const handleAddImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages([...images, {
        id: images.length + 1,
        src: imageUrl,
        alt: file.name
      }]);
    }
  };

  const handleShare = (image) => {
    const shareData = {
      title: image.alt,
      text: 'Check out this amazing photo!',
      url: image.src
    };

    if (navigator.share) {
      navigator.share(shareData)
        .catch((error) => console.log('Error sharing:', error));
    } else {
      // Fallback for browsers that don't support native sharing
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareData.text} ${shareData.url}`)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  const handleCopyUrl = (imageSrc) => {
    navigator.clipboard.writeText(imageSrc)
      .then(() => alert('Image URL copied to clipboard!'))
      .catch(err => console.error('Failed to copy URL:', err));
  };

  const handleDownload = async (image) => {
    try {
      const response = await fetch(image.src);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${image.alt || 'photo'}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading image:', error);
    }
  };

  return (
    <div className="gallery-section">
      <h2>Photo Gallery</h2>
      <div className="gallery-actions">
        <label className="add-photo-btn">
          <input
            type="file"
            accept="image/*"
            onChange={handleAddImage}
            style={{ display: 'none' }}
          />
          Add Photo
        </label>
      </div>
      <div className="gallery-grid">
        {images.map((image) => (
          <div key={image.id} className="gallery-item">
            <img src={image.src} alt={image.alt} />
            <div className="gallery-item-overlay">
              <div className="gallery-item-buttons">
                <button onClick={() => handleShare(image)} className="action-btn share-btn">
                  Share
                </button>
                <button onClick={() => handleCopyUrl(image.src)} className="action-btn copy-btn">
                  Copy URL
                </button>
                <button onClick={() => handleDownload(image)} className="action-btn download-btn">
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery; 