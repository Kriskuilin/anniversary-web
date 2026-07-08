import { useEffect, useRef, useState } from 'react';
import { getMediaUrl, getPhotoUrl, getPhotoCaption, getThumbUrl } from '../data/timeline';

function MediaSection({ event, onPhotoClick, photoCount, hasPhotos }) {
  const photoSizeClass = photoCount === 1 ? 'photos-1' : photoCount === 2 ? 'photos-2' : photoCount >= 3 ? 'photos-multi' : '';
  const photosClasses = ['event-photos', photoSizeClass].filter(Boolean).join(' ');

  return (
    <div className="timeline-media">
      {/* === Photos: Polaroid frame style === */}
      {hasPhotos && (
        <div className={photosClasses}>
          {event.photos.map((photo, i) => (
            <div
              key={i}
              className="polaroid-frame"
              style={{ '--rotate': `${(i % 3 === 0 ? -1.5 : i % 3 === 1 ? 1.2 : -0.8)}deg` }}
            >
              <img
                src={getThumbUrl(photo)}
                alt={getPhotoCaption(photo) || event.title}
                className="polaroid-img"
                loading="eager"
                decoding="async"
                onLoad={(e) => { e.currentTarget.classList.add('loaded'); }}
                onClick={() => onPhotoClick && onPhotoClick(event, i)}
              />
              {getPhotoCaption(photo) && (
                <span className="polaroid-caption">{getPhotoCaption(photo)}</span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* === Videos (mixed with photos): separate row below Polaroids === */}
      {hasPhotos && event.videos.length > 0 && (
        <div className="event-videos-row">
          {event.videos.map((video, i) => (
            <div key={`v-${i}`} className="film-reel film-reel-inline">
              <div className="film-reel-sprockets" />
              <video
                src={getMediaUrl(video)}
                controls
                preload="none"
                playsInline
                className="film-reel-video"
              />
              <div className="film-reel-sprockets" />
            </div>
          ))}
        </div>
      )}

      {/* === Videos (pure video event, no photos): Film reel frame === */}
      {!hasPhotos && event.videos.map((video, i) => (
        <div key={`v-${i}`} className="film-reel">
          <div className="film-reel-sprockets" />
          <video
            src={getMediaUrl(video)}
            controls
            preload="none"
            playsInline
            className="film-reel-video"
          />
          <div className="film-reel-sprockets" />
        </div>
      ))}
    </div>
  );
}

export default function TimelineCard({ event, onPhotoClick, isPreamble }) {
  const cardRef = useRef(null);
  const [isNear, setIsNear] = useState(false);

  const totalMedia = event.photos.length + event.videos.length;
  const hasMedia = totalMedia > 0;
  const photoCount = event.photos.length;
  const hasPhotos = photoCount > 0;

  const rowClasses = [
    'timeline-row',
    isPreamble ? 'preamble' : '',
    event.isMilestone ? 'milestone-event' : '',
  ].filter(Boolean).join(' ');

  // Lazy-mount media + preload images when card approaches viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          // Preload photos into browser cache
          event.photos.forEach((photo) => {
            const img = new Image();
            img.src = getPhotoUrl(photo);
          });
          observer.disconnect();
        }
      },
      { rootMargin: '1000px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [event.photos]);

  // Estimate placeholder height to prevent layout shift
  const placeholderStyle = hasMedia
    ? photoCount >= 3
      ? { minHeight: '260px' }
      : photoCount >= 1
        ? { minHeight: '220px' }
        : { minHeight: '200px' }
    : undefined;

  return (
    <div ref={cardRef} className={rowClasses} id={event.id} style={{ '--event-color': event.color }}>
      {/* Clean marker dot on the timeline line */}
      <div className="timeline-marker">
        <div className={`timeline-dot${event.isMilestone ? ' milestone' : ''}`} />
      </div>

      {/* Content area */}
      <div className={`timeline-body${hasMedia ? ' has-media' : ''}`}>
        {/* Text column — always rendered (lightweight) */}
        <div className="timeline-text">
          <span className="event-date">{event.date}</span>
          <h3 className="event-title">{event.title}</h3>
          <p className="event-subtitle">{event.subtitle}</p>
          <p className="event-desc">{event.description}</p>
        </div>

        {/* Media: only mounted when near viewport */}
        {isNear ? (
          <MediaSection event={event} onPhotoClick={onPhotoClick} photoCount={photoCount} hasPhotos={hasPhotos} />
        ) : hasMedia ? (
          <div className="timeline-media-placeholder" style={placeholderStyle} />
        ) : null}

        {totalMedia === 0 && (
          <p className="event-empty">记忆中的美好时光</p>
        )}
      </div>
    </div>
  );
}
