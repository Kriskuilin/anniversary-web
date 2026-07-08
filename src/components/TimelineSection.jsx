import { useState, useEffect } from 'react';
import { preambleEvents, mainEvents } from '../data/timeline';
import TimelineCard from './TimelineCard';
import GalleryModal from './GalleryModal';

export default function TimelineSection({ onActiveMilestone }) {
  const [selectedMedia, setSelectedMedia] = useState(null); // { event, index }

  // Track which milestone is in view (main timeline only)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const event = mainEvents.find(e => e.id === entry.target.id);
          if (event && event.isMilestone) {
            onActiveMilestone(event.id);
          }
        }
      });
    }, observerOptions);

    // Observe both preamble and main events for active milestone tracking
    [...preambleEvents, ...mainEvents].forEach(event => {
      const el = document.getElementById(event.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onActiveMilestone]);

  const openLightbox = (event, index) => {
    setSelectedMedia({ event, index });
  };

  return (
    <section className="timeline-section" id="timeline">
      {/* Single continuous timeline line on the left */}
      <div className="timeline-line" />

      {/* ===== 前言 ===== */}
      <div className="timeline-section-header preamble-header">
        <span className="section-label">前言</span>
        <h2>在我们故事开始之前</h2>
        <p>PROLOGUE · 那些最初的相遇和心动</p>
      </div>

      {preambleEvents.map((event, index) => (
        <TimelineCard
          key={event.id}
          event={event}
          index={index}
          onPhotoClick={openLightbox}
          isPreamble
        />
      ))}

      {/* Section divider */}
      <div className="timeline-divider">
        <div className="timeline-divider-dot" />
      </div>

      {/* ===== 主时间线 ===== */}
      <div className="timeline-section-header main-header">
        <span className="section-label">时间线</span>
        <h2>我们的故事</h2>
        <p>2023.10.16 — 2026.07.11 · 每一个瞬间都值得铭记</p>
      </div>

      {mainEvents.map((event, index) => (
        <TimelineCard
          key={event.id}
          event={event}
          index={index}
          onPhotoClick={openLightbox}
        />
      ))}

      {/* Lightbox for individual photo/video clicks */}
      {selectedMedia && (
        <GalleryModal
          event={selectedMedia.event}
          initialIndex={selectedMedia.index}
          onClose={() => setSelectedMedia(null)}
        />
      )}

      {/* Footer */}
      <div className="footer">
        <div className="footer-quote">
          "A thousand days with you taught me one thing —<br />
          I want a thousand more. And then forever."
        </div>
        <p className="footer-quote-sub">
          一千天太短，我想用一生来续。
        </p>
        <p className="footer-proposal">
          丽蓉宝贝，嫁给我。
        </p>
        <div className="footer-heart">♥</div>
      </div>
    </section>
  );
}
