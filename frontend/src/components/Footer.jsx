import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Newsletter / Subscribe */}
                    <div className="footer-section">
                        <h5 className="footer-heading">Subscribe to the Skin Bulletin</h5>
                        <div className="footer-subscribe-form" style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '400px', marginBottom: '2rem' }}>
                            <input type="email" placeholder="E-mail" style={{ flexGrow: 1, padding: '0.8rem', borderRadius: '4px', border: 'none', fontFamily: 'var(--font-body)' }} />
                            <button className="btn" style={{ backgroundColor: 'white', color: 'var(--color-accent)', borderRadius: '4px', padding: '0.8rem 1.5rem', whiteSpace: 'nowrap' }}>Sign Up</button>
                        </div>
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

                    {/* Contact */}
                    <div className="footer-section">
                        <h5 className="footer-heading">Contact Us</h5>
                        <ul className="footer-contact-links">
                            <li>Mountsfield Close, Stanwell,<br />Staines, GB, TW19 6AP</li>
                            <li><a href="mailto:supreena@skynclin.info">supreena@skynclin.info</a></li>
                            <li><a href="tel:07700156621">07700 156621</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} SKYN.CLIN. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
