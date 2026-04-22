import React, { useState, useRef, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Volume2, VolumeX, Shield, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
    }
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = 0.2; // Explicitly forces 20% volume
      audioRef.current.play().catch(e => console.log('Audio play failed', e));
    }
    setIsPlaying(!isPlaying);
  };

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'EVENTS', path: '/events' },
  ];

  return (
    <>
      <audio ref={audioRef} loop>
        <source src="/bg-music.mp3" type="audio/mpeg" />
      </audio>
      
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, 
        height: '80px', background: 'rgba(14, 12, 10, 0.8)', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px', zIndex: 1000, borderBottom: '1px solid rgba(255,255,255,0.05)'
      }}>
        
        {/* Left: Audio Toggle */}
        <button onClick={toggleAudio} style={{ 
          background: 'rgba(255,255,255,0.05)', border: 'none', padding: '10px', 
          borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s'
        }}>
          {isPlaying ? <Volume2 color="#C9A84C" size={20} /> : <VolumeX color="#C9A84C" size={20} />}
        </button>

        {/* Center: Desktop Nav */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '40px' }}>
          {navLinks.map(link => (
            <NavLink 
              key={link.path} 
              to={link.path}
              style={({ isActive }) => ({
                textDecoration: 'none',
                fontFamily: 'Outfit, sans-serif',
                fontSize: '1rem',
                fontWeight: '600',
                letterSpacing: '2px',
                color: isActive ? 'var(--gold)' : 'white',
                borderBottom: isActive ? '2px solid var(--gold)' : '2px solid transparent',
                paddingBottom: '4px',
                transition: 'all 0.3s'
              })}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right: Admin */}
        <NavLink to="/admin" style={{ display: 'flex', alignItems: 'center', color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
        >
          <Shield size={24} />
        </NavLink>
        
      </nav>
    </>
  );
}
