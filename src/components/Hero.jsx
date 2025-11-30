import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <div
      name="hero"
      style={{
        height: '100vh',
        width: '100%',
        background: 'var(--bg-primary)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        left: '-10%',
        width: '50%',
        height: '50%',
        background: 'radial-gradient(circle, rgba(145,94,255,0.15) 0%, rgba(5,8,22,0) 70%)',
        zIndex: 0
      }}></div>

      <div className="container" style={{ zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '20px' }}>
            Hi, I'm <span style={{ color: 'var(--accent)' }}>Karthikeyan</span>
          </h1>
          <p style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '40px' }}>
            Java Full Stack Developer
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}
        >
          <Link to="projects" smooth duration={500}>
            <button style={{
              padding: '12px 30px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'var(--bg-primary)',
              backgroundColor: 'var(--accent)',
              borderRadius: '30px',
              transition: 'transform 0.3s'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              View Work
            </button>
          </Link>
          <Link to="contact" smooth duration={500}>
            <button style={{
              padding: '12px 30px',
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'var(--accent)',
              backgroundColor: 'transparent',
              border: '2px solid var(--accent)',
              borderRadius: '30px',
              transition: 'background 0.3s, color 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'var(--accent)';
              e.target.style.color = 'var(--bg-primary)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = 'var(--accent)';
            }}
            >
              Contact Me
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 24, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
        style={{
          position: 'absolute',
          bottom: '30px',
          width: '35px',
          height: '64px',
          borderRadius: '30px',
          border: '4px solid var(--text-secondary)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '10px'
        }}
      >
        <div style={{
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          backgroundColor: 'var(--text-secondary)',
          marginBottom: '5px'
        }}></div>
      </motion.div>
    </div>
  );
};

export default Hero;
