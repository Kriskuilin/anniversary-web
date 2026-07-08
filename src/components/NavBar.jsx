import { useState, useEffect } from 'react';
import { milestones } from '../data/timeline';

export default function NavBar({ activeMilestone }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setMobileOpen(false);
  };

  // Pick key milestones for the nav (first of each year + major events)
  const navMilestones = [
    { id: 'newyear-2024', label: '跨年', year: '2024' },
    { id: 'beihai-2024', label: '北海', year: '2024' },
    { id: 'graduation-2024', label: '毕业', year: '2024' },
    { id: 'beijing-2024', label: '北京', year: '2024' },
    { id: 'shanghai-2024', label: '迪士尼', year: '2024' },
    { id: 'jiuzhaigou-2025', label: '九寨沟', year: '2025' },
    { id: 'dongbei-2026', label: '东北', year: '2026' },
    { id: 'western-sichuan-2026', label: '川西', year: '2026' },
  ];

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <a href="#" className="navbar-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <span className="dot" />
        Kris & Rong
      </a>

      <button
        className="navbar-mobile-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Menu"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      <div className={`navbar-milestones${mobileOpen ? ' mobile-open' : ''}`}>
        {navMilestones.map((m) => (
          <button
            key={m.id}
            className={`navbar-milestone${activeMilestone === m.id ? ' active' : ''}`}
            onClick={() => scrollTo(m.id)}
          >
            <span className="milestone-dot" />
            <span>{m.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
