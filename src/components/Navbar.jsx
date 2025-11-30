import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 1, link: 'about' },
    { id: 2, link: 'skills' },
    { id: 3, link: 'education' },
    { id: 4, link: 'projects' },
    { id: 5, link: 'contact' },
  ];

  return (
    <nav
      className={`fixed w-full h-20 z-50 flex justify-between items-center px-4 text-white transition-all duration-300 ${
        scrolled ? 'bg-primary shadow-lg' : 'bg-transparent'
      }`}
      style={{ 
        backgroundColor: scrolled ? 'var(--bg-primary)' : 'transparent',
        boxShadow: scrolled ? '0 4px 6px rgba(0,0,0,0.1)' : 'none',
        position: 'fixed',
        width: '100%',
        height: '80px',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px',
        transition: 'all 0.3s ease'
      }}
    >
      <div>
        <h1 className="text-4xl font-signature ml-2" style={{ fontSize: '2rem', fontWeight: 'bold', cursor: 'pointer' }}>
          <Link to="hero" smooth duration={500}>
            Karthikeyan<span style={{ color: 'var(--accent)' }}>.</span>
          </Link>
        </h1>
      </div>

      <ul style={{ display: 'flex', gap: '30px' }} className="hidden md:flex">
        {links.map(({ id, link }) => (
          <li
            key={id}
            style={{ 
              cursor: 'pointer', 
              textTransform: 'capitalize', 
              color: 'var(--text-secondary)',
              fontWeight: '500',
              transition: 'color 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            <Link to={link} smooth duration={500}>
              {link}
            </Link>
          </li>
        ))}
      </ul>

      <div
        onClick={() => setNav(!nav)}
        style={{ cursor: 'pointer', zIndex: 10, display: 'none' }} // Hidden on desktop, need media query for mobile
        className="md:hidden"
      >
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {nav && (
        <ul style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)'
        }}>
          {links.map(({ id, link }) => (
            <li
              key={id}
              style={{ padding: '16px', cursor: 'pointer', textTransform: 'capitalize', fontSize: '24px' }}
            >
              <Link onClick={() => setNav(!nav)} to={link} smooth duration={500}>
                {link}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
