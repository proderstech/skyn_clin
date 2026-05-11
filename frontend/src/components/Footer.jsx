import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/images/LOGO.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand & Newsletter */}
                    <div className="footer-section">
                        <img src={logoImg} alt="SkynClin Logo" className="logo mb-3" style={{ maxHeight: '150px', width: 'auto' }} />
                        <p className="mb-4" style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>
                            Empowering you with the knowledge, confidence, and treatments needed to achieve radiant, healthy skin.
                        </p>
                        <h5 className="footer-heading mb-2">Join Our Newsletter</h5>
                        <form className="newsletter-form" style={{ display: 'flex', gap: '0.5rem' }}>
                            <input type="email" placeholder="Email Address" className="form-control" style={{ padding: '0.8rem' }} required />
                            <button type="submit" className="btn btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Subscribe</button>
                        </form>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h5 className="footer-heading">Quick Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/services">Treatments & Services</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/consultation">Book Consultation</Link></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div className="footer-section">
                        <h5 className="footer-heading">Connect</h5>
                        <ul className="footer-links">
                            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
                            <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
                            <li><a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a></li>
                        </ul>
                    </div>

                    {/* Contact & Map */}
                    <div className="footer-section">
                        <h5 className="footer-heading">Contact Us</h5>
                        <ul className="footer-links" style={{ color: 'var(--color-text-light)', fontSize: '0.95rem' }}>
                            <li className="mb-2">Mountsfield Close, Stanwell,<br />Staines, GB, TW19 6AP</li>
                            <li className="mb-2">supreena@skynclin.info</li>
                            <li className="mb-2">07700 156621</li>
                        </ul>
                    </div>
                </div>

                <div className="trust-badges">
                    <div className="trust-badge-item">✓ CQC Registered</div>
                    <div className="trust-badge-item">✓ Award Winning Clinic</div>
                    <div className="trust-badge-item">✓ 5-Star Google Reviews</div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} SKYN.CLIN. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
