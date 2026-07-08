import { useEffect, useCallback, useState } from 'react';
import { getMediaUrl, getPhotoUrl } from '../data/timeline';

export default function GalleryModal({ event, initialIndex = 0, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Build unified media list: photos first, then videos
  const mediaItems = [
    ...event.photos.map(f => ({ type: 'image', file: f })),
    ...event.videos.map(f => ({ type: 'video', file: f })),
  ];

  const current = mediaItems[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex(i => (i + 1) % mediaItems.length);
  }, [mediaItems.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex(i => (i - 1 + mediaItems.length) % mediaItems.length);
  }, [mediaItems.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, goNext, goPrev]);

  if (!current) return null;

  return (
    <div className="gallery-overlay" onClick={onClose}>
      <div className="gallery-content" onClick={e => e.stopPropagation()}>
        <button className="gallery-close" onClick={onClose}>✕</button>

        <div className="gallery-media-wrapper">
          {mediaItems.length > 1 && (
            <button className="gallery-nav prev" onClick={goPrev}>〈</button>
          )}

          {current.type === 'image' ? (
            <img
              src={getPhotoUrl(current.file)}
              alt={event.title}
              className="gallery-media"
            />
          ) : (
            <video
              src={getMediaUrl(current.file)}
              controls
              autoPlay
              playsInline
              className="gallery-media"
            />
          )}

          {mediaItems.length > 1 && (
            <button className="gallery-nav next" onClick={goNext}>〉</button>
          )}
        </div>

        <div className="gallery-info">
          <h3>{event.title}</h3>
          <p>{event.subtitle}</p>
          <div className="gallery-counter">
            {currentIndex + 1} / {mediaItems.length}
          </div>
        </div>
      </div>
    </div>
  );
}
