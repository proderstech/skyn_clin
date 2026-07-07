import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/images/LOGO.png';

const treatments = [
    { path: '/treatments/hair-removal', label: 'Hair Removal' },
    { path: '/treatments/electrolysis', label: 'Electrolysis' },
    { path: '/treatments/skin-tag-dpn-removal', label: 'Skin Tag and DPN Removal' },
    { path: '/treatments/pigmentation-and-scarring', label: 'Pigmentation and Scarring' },
    { path: '/treatments/skin-tightening', label: 'Skin Tightening' },
    { path: '/treatments/back-rejuvenation', label: 'Back Rejuvenation' },
    { path: '/treatments/signature-mixology-facial', label: 'Signature Mixology Facial' }
];

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSubmenu, setActiveSubmenu] = useState(null); // 'concerns', 'treatments', or null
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

    useEffect(() => {
        setIsMenuOpen(false);
        setActiveSubmenu(null);
    }, [location]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (isMenuOpen) {
            setActiveSubmenu(null);
        }
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container fluid-nav">
                <Link to="/" className="logo" style={{ display: 'flex', alignItems: 'center' }}>
                    <img src={logoImg} alt="SkynClin Logo" style={{ maxHeight: '100px', width: 'auto' }} />
                </Link>

                {/* Desktop Nav */}
                <nav className="nav-links">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                    <div className="nav-dropdown">
                        <span className={`nav-link ${location.pathname.includes('/treatments') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>Concerns</span>
                        <div className="dropdown-content">
                            {treatments.map((t, idx) => (
                                <Link key={idx} to={t.path} className="dropdown-item">{t.label}</Link>
                            ))}
                        </div>
                    </div>
                    <div className="nav-dropdown">
                        <span className={`nav-link ${location.pathname.includes('/treatments') ? 'active' : ''}`} style={{ cursor: 'pointer' }}>
                            Treatments ▼
                        </span>
                        <div className="dropdown-content">
                            {treatments.map((t, idx) => (
                                <Link key={idx} to={t.path} className="dropdown-item">{t.label}</Link>
                            ))}
                        </div>
                    </div>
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
                    {!activeSubmenu ? (
                        <>
                            <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
                            <span className="nav-link" onClick={() => setActiveSubmenu('concerns')} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                Concerns
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                            </span>
                            <span className="nav-link" onClick={() => setActiveSubmenu('treatments')} style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                Treatments
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                            </span>
                            <Link to="/about" className="nav-link" onClick={toggleMenu}>About Us</Link>
                            <Link to="/consultation" className="nav-link" onClick={toggleMenu}>Consultation</Link>
                        </>
                    ) : (
                        <div className="mobile-submenu-container" style={{ padding: '0 1rem' }}>
                            <div className="mobile-submenu-header" onClick={() => setActiveSubmenu(null)}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                                Back
                            </div>
                            <div className="mobile-submenu-list">
                                {treatments.map((t, idx) => (
                                    <Link key={idx} to={t.path} className="mobile-submenu-link" onClick={toggleMenu}>{t.label}</Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
