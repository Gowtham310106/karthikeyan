import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{
            width: '100%',
            padding: '20px 0',
            background: 'var(--bg-primary)',
            color: 'var(--text-secondary)',
            textAlign: 'center',
            borderTop: '1px solid var(--bg-tertiary)'
        }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '20px' }}>
                    <a href="#" target="_blank" rel="noopener noreferrer" style={{ fontSize: '24px', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}><FaGithub /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" style={{ fontSize: '24px', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}><FaLinkedin /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" style={{ fontSize: '24px', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}><FaTwitter /></a>
                </div>
                <p style={{ fontSize: '14px' }}>
                    &copy; {new Date().getFullYear()} Karthikeyan M. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
