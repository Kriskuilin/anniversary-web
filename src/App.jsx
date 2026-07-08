import { useState, useCallback } from 'react';
import ParticleBackground from './components/ParticleBackground';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import AudioPlayer from './components/AudioPlayer';

export default function App() {
  const [activeMilestone, setActiveMilestone] = useState(null);

  const handleActiveMilestone = useCallback((id) => {
    setActiveMilestone(id);
  }, []);

  return (
    <div className="app-container">
      <ParticleBackground />
      <NavBar activeMilestone={activeMilestone} />
      <HeroSection />
      <TimelineSection onActiveMilestone={handleActiveMilestone} />
      <AudioPlayer />
    </div>
  );
}
