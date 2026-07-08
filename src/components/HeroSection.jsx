import { useEffect, useRef, useState } from 'react';
import { heroVideo, heroPoster, getMediaUrl } from '../data/timeline';

export default function HeroSection() {
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Attempt to play video, fallback to poster if it fails
    const playVideo = async () => {
      try {
        video.muted = true;
        video.playsInline = true;
        await video.play();
        setVideoLoaded(true);
      } catch {
        // Video might not load — that's okay, poster shows
        setVideoLoaded(false);
      }
    };

    playVideo();
  }, []);

  // Calculate days — this would ideally be dynamic, but for the preview we use a visual
  // The user can set the actual date later

  return (
    <section className="hero-section" id="hero">
      <div className="hero-video-wrapper">
        <video
          ref={videoRef}
          poster={getMediaUrl(heroPoster)}
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={getMediaUrl(heroVideo)} type="video/mp4" />
        </video>
        {!videoLoaded && (
          <img
            src={getMediaUrl(heroPoster)}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.45)',
            }}
          />
        )}
      </div>

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-badge">
          2023.10.16 — 2026.07.11
        </div>

        <h1 className="hero-title">
          我们的<br />
          <span className="accent">一千天</span>
        </h1>

        <p className="hero-subtitle">
          Every moment with you is a beautiful memory
        </p>

        <div className="hero-days">1000</div>
        <div className="hero-days-label">D A Y S  ·  一 千 个 日 夜</div>
      </div>

      <div className="hero-scroll-hint">
        <span>SCROLL</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
