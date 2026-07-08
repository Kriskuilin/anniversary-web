import { useState, useRef, useEffect, useCallback } from 'react';

const AUDIO_FILE = 'Epiphany+-+立体声版本.wav';

export default function AudioPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // Aggressively try to autoplay — on mount and on any user interaction
  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || playing) return;
    audio.volume = 0.35;
    audio.play().then(() => setPlaying(true)).catch(() => {});
  }, [playing]);

  // Try immediately on mount
  useEffect(() => {
    tryPlay();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Also try on first user interaction (fallback for browsers that block autoplay)
  useEffect(() => {
    const events = ['click', 'scroll', 'keydown', 'touchstart'];
    const handler = () => {
      tryPlay();
      events.forEach(e => document.removeEventListener(e, handler));
    };
    events.forEach(e => document.addEventListener(e, handler, { once: true }));
    return () => events.forEach(e => document.removeEventListener(e, handler));
  }, [tryPlay]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 0.35;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto" autoPlay>
        <source src={`/materials/${encodeURIComponent(AUDIO_FILE)}`} type="audio/wav" />
      </audio>
      <button
        className={`music-toggle${playing ? ' playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? '暂停音乐' : '播放音乐'}
        title={playing ? '暂停音乐' : '播放音乐'}
      >
        <span className="music-icon">{playing ? '♪' : '♫'}</span>
        {!playing && <span className="music-hint">MUSIC</span>}
      </button>
    </>
  );
}
