import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/images/LOGO.png';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes
    useEffect(() => {
        setIsMenuOpen(false);
    }, [location]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center' }}>
                    <img src={logoImg} alt="SkynClin Logo" style={{ maxHeight: '150px', width: 'auto' }} />
                </Link>

                {/* Desktop Nav */}
                <nav className="nav-links">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                    <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>Services</Link>
                    <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About Us</Link>
                    <Link to="/consultation" className={`nav-link ${location.pathname === '/consultation' ? 'active' : ''}`}>Consultation</Link>
                </nav>

                {/* Mobile Menu Button */}
                <button className="hamburger" onClick={toggleMenu} aria-label="Toggle Menu">
                    ☰
                </button>

                {/* Mobile Slide Menu */}
                <div className={`overlay ${isMenuOpen ? 'show' : ''}`} onClick={toggleMenu}></div>
                <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                    <button className="close-menu" onClick={toggleMenu}>&times;</button>
                    <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
                    <Link to="/services" className="nav-link" onClick={toggleMenu}>Services</Link>
                    <Link to="/about" className="nav-link" onClick={toggleMenu}>About Us</Link>
                    <Link to="/consultation" className="nav-link" onClick={toggleMenu}>Consultation</Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
