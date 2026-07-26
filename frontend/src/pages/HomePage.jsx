import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import heroImage from '../assets/Home.png';
import before1 from '../assets/before after photos/Before(1).jpg';
import before2 from '../assets/before after photos/Before(2).jpg';
import before3 from '../assets/before after photos/before(3).jpg';
import before4 from '../assets/before after photos/Before(4).jpg';
import before5 from '../assets/before after photos/Before(5).jpg';
import after1 from '../assets/before after photos/After(1).jpg';
import after2 from '../assets/before after photos/After(2).jpg';
import after3 from '../assets/before after photos/after(3).jpg';
import after4 from '../assets/before after photos/After(4).jpg';
import after5 from '../assets/before after photos/After(5).jpg';
import harparsBazaarImage from "../assets/images/harpar's bazaar.jpeg";

const BeforeAfterSlider = ({ beforeImage, afterImage }) => {
    const [sliderPosition, setSliderPosition] = useState(50);

    return (
        <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: '10px' }}>
            <img src={afterImage} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}>
                <img src={beforeImage} alt="Before" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.2rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', zIndex: 2 }}>Before</div>
            <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.2rem 1rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-accent)', zIndex: 2 }}>After</div>
            <input type="range" min="0" max="100" value={sliderPosition} onChange={(e) => setSliderPosition(e.target.value)} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'ew-resize', zIndex: 3 }} />
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${sliderPosition}%`, width: '2px', backgroundColor: 'white', transform: 'translateX(-50%)', pointerEvents: 'none', zIndex: 2, boxShadow: '0 0 5px rgba(0,0,0,0.3)' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '30px', height: '30px', backgroundColor: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 5px rgba(0,0,0,0.3)' }}>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        <div style={{ width: 0, height: 0, borderTop: '4px solid transparent', borderBottom: '4px solid transparent', borderRight: '4px solid var(--color-accent)' }}></div>
                        <div style={{ width: 0, height: 0, borderTop: '4px solid transparent', borderBottom: '4px solid transparent', borderLeft: '4px solid var(--color-accent)' }}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const HomePage = () => {
    const [activeFaq, setActiveFaq] = useState(null);
    const [activeTreatment, setActiveTreatment] = useState(null);

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    const toggleTreatment = (index) => {
        setActiveTreatment(activeTreatment === index ? null : index);
    };

    const signatureTreatments = [
        { id: 'hair-removal', title: 'HAIR REMOVAL', desc: 'Advanced laser technology for safe, effective, and long-lasting hair reduction on all skin types.' },
        { id: 'electrolysis', title: 'ELECTROLYSIS', desc: 'The only FDA-approved method for permanent hair removal, suitable for all hair colors and types.' },
        { id: 'skin-tag-dpn-removal', title: 'SKIN TAG AND DPN REMOVAL', desc: 'Safe and precise removal of skin tags, DPN, and minor skin blemishes for a smooth complexion.' },
        { id: 'pigmentation-and-scarring', title: 'PIGMENTATION AND SCARRING', desc: 'Targeted treatments to fade dark spots, even out skin tone, and reduce the appearance of scarring.' },
        { id: 'skin-tightening', title: 'SKIN TIGHTENING', desc: 'Non-invasive treatments to stimulate collagen, firm sagging skin, and restore youthful contours.' },
        { id: 'back-rejuvenation', title: 'BACK REJUVENATION', desc: 'Comprehensive care for the back, addressing blemishes, congestion, and uneven texture for clear, glowing skin.' },
        { id: 'signature-mixology-facial', title: 'DULL SKIN', desc: 'Discover the art of beautifully balanced skin with our Signature Mixology Facial – a luxurious treatment designed to restore radiance, refine texture and leave you feeling completely rejuvenated.' }
    ];

    const faqs = [
        {
            question: "Is the initial consultation really free?",
            answer: "Yes, our comprehensive initial consultation is completely free. We believe in understanding your unique needs before recommending any treatments."
        },
        {
            question: "Are your treatments safe?",
            answer: "Absolutely. All our treatments are performed by qualified professionals using FDA-approved equipment and premium products in a sterile, clinical environment."
        },
        {
            question: "How do I know which treatment is right for me?",
            answer: "During your free consultation, our experts will assess your skin, discuss your goals, and create a bespoke treatment plan tailored specifically to you."
        }
    ];

    return (
        <div className="home-page">
            {/* 1. Hero Section */}
            <section className="hero">
                <div className="hero-container">
                    <div className="hero-content-wrapper">
                        <p style={{ fontSize: '0.90rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text-light)', marginBottom: '0.5rem', fontFamily: 'var(--font-body)' }}>Est 2022</p>
                        <h3 className="hero-title">A Little <strong>Luxury</strong> for Your Skin. <br /> Laser and Aesthetics <strong>Staines</strong></h3>

                        {/* Desktop Description */}
                        <p className="hero-description desktop-only">
                            A female only clinic based in a private home setting delivering regenerative skin treatments, blemish removal, subtle aesthetic enhancements and laser hair removal in the heart of Stanwell, Staines.
                        </p>

                        {/* Desktop Button */}
                        <Link to="/consultation" className="hero-btn-appointment desktop-only">Book an Appointment</Link>
                    </div>

                    <div className="hero-image-wrapper">
                        <img
                            src={heroImage}
                            alt="Regenerative Aesthetics"
                            className="hero-image-main"
                        />
                        {/* Mobile Button - Overlaying image */}
                        <Link to="/consultation" className="hero-btn-appointment mobile-only overlay-btn">Book an Appointment</Link>
                    </div>

                    {/* Mobile Description */}
                    <p className="hero-description mobile-only">
                        A female only clinic based in a private home setting delivering regenerative skin treatments, blemish removal, subtle aesthetic enhancements and laser hair removal in the heart of
                        Stanwell, Staines.
                    </p>
                </div>
            </section>

            {/* Harper's Bazaar Image Banner */}
            <section className="harpars-banner" style={{ backgroundColor: '#F2EAE1', padding: '30px 0' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <img
                        src={harparsBazaarImage}
                        alt="Harper's Bazaar Feature"
                        style={{ maxWidth: '420px', width: '90%', height: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
                    />
                </div>
            </section>

            {/* Brand Logos Tagline Banner */}
            <section className="brand-logos-banner" style={{ background: 'linear-gradient(to right, #6b8cba, #95b3d7, #6b8cba)', padding: '0.5rem 0', overflow: 'hidden' }}>
                <div className="container brand-logos-container">
                    <img src="/brands/brand_logo.png" alt="Featured Brand 1" className="brand-logo-img" />
                    <img src="/brands/brand_logo1.png" alt="Featured Brand 2" className="brand-logo-img" />
                    <img src="/brands/brand_logo2.png" alt="Featured Brand 3" className="brand-logo-img" />
                    <img src="/brands/brand_logo3.png" alt="Featured Brand 4" className="brand-logo-img" />
                    <img src="/brands/brand_logo4.png" alt="Featured Brand 5" className="brand-logo-img" />
                    <img src="/brands/medik8_logo.webp" alt="Medik8" className="brand-logo-img" style={{ filter: 'invert(1)', mixBlendMode: 'screen', height: '70px' }} />
                </div>
            </section>

            {/* 2. Featured Services */}
            <section className="section-padding signature-section" style={{ backgroundColor: '#F2EAE1' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="signature-title">Signature <strong>Treatments</strong></h2>
                    </div>

                    <div className="services-list" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <ul>
                            {signatureTreatments.map((item, index) => (
                                <li key={index} className="signature-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                                    <div
                                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}
                                        onClick={() => toggleTreatment(index)}
                                    >
                                        <span>{item.title}</span>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" className="chevron-icon" style={{ transform: activeTreatment === index ? 'rotate(180deg)' : 'none' }}>
                                            <polyline points="6 9 12 15 18 9"></polyline>
                                        </svg>
                                    </div>
                                    <div style={{
                                        maxHeight: activeTreatment === index ? '200px' : '0',
                                        overflow: 'hidden',
                                        transition: 'max-height 0.3s ease',
                                        marginTop: activeTreatment === index ? '1rem' : '0',
                                        textAlign: 'left'
                                    }}>
                                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', fontFamily: 'var(--font-body)', textTransform: 'none', letterSpacing: 'normal', marginBottom: '1rem' }}>
                                            {item.desc}
                                        </p>
                                        <Link to={`/treatments/${item.id}`} className="btn btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.8rem', backgroundColor: 'transparent', border: '1px solid #111', color: '#111' }}>View Treatment</Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="text-center" style={{ marginTop: '3rem', display: 'none' }}>
                        <Link to="/services" className="btn btn-primary">View All Services</Link>
                    </div>
                </div>
            </section>

            {/* Our Standard – Promise Section */}
            <section style={{ backgroundColor: '#F5F0EA', padding: '5rem 2rem' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                    {/* Top row: heading left, quote right */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                        <div style={{ flex: '1 1 380px' }}>
                            <p style={{ fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#8a7e72', marginBottom: '1rem', fontFamily: 'var(--font-body)' }}>Our Standard</p>
                            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: '400', lineHeight: '1.2', color: '#1a1a1a', margin: 0 }}>
                                The promise we made<br />on day one, kept.
                            </h2>
                        </div>
                        <div style={{ flex: '1 1 340px', paddingTop: '0.5rem' }}>
                            <blockquote style={{ margin: 0, fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: '1.05rem', color: '#4a4440', lineHeight: '1.7', borderLeft: 'none' }}>
                                "The most excellent, most comfortable, and safest treatments that non-invasive technology allows, at a fair and reasonable price."
                            </blockquote>
                            <p style={{ marginTop: '0.8rem', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#8a7e72', fontFamily: 'var(--font-body)' }}>
                                SUPREENA SKYN.CLIN Founder
                            </p>
                        </div>
                    </div>

                    {/* Dotted divider */}
                    <div style={{ borderTop: '1px dashed #b0a89e', marginBottom: '3.5rem' }} />

                    {/* Three pillars */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2.5rem' }}>
                        {[
                            {
                                number: '01',
                                title: 'Qualified clinicians',
                                desc: 'Every treatment is delivered by clinicians who undergo rigorous training and keep current with new techniques. No exceptions, no shortcuts.',
                                highlight: false
                            },
                            {
                                number: '02',
                                title: 'Clinical-grade technology',
                                desc: 'We invest in laser, light and injectable systems that have the safety and efficacy data behind them. The kit you would find in a hospital, not a high-street salon.',
                                highlight: true
                            },
                            {
                                number: '03',
                                title: 'Fair, transparent pricing',
                                desc: 'Every treatment page lists a starting price. Your personalised plan is agreed in the free consultation. No upsells, no surprises at the till.',
                                highlight: false
                            }
                        ].map((pillar) => (
                            <div key={pillar.number} style={{ flex: '1 1 280px' }}>
                                <p style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                                    fontWeight: '300',
                                    color: pillar.highlight ? '#7eaed4' : '#c5bdb5',
                                    margin: '0 0 0.4rem 0',
                                    lineHeight: 1
                                }}>
                                    {pillar.number}
                                </p>
                                <h3 style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontStyle: 'italic',
                                    fontWeight: '400',
                                    fontSize: '1.2rem',
                                    color: pillar.highlight ? '#5a96be' : '#1a1a1a',
                                    margin: '0 0 0.75rem 0'
                                }}>
                                    {pillar.title}
                                </h3>
                                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: '#6b635c', lineHeight: '1.7', margin: 0 }}>
                                    {pillar.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Results Gallery */}
            <section className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Real Time Before & After</h2>
                    </div>
                    <div style={{ display: 'flex', overflowX: 'auto', gap: '2rem', paddingBottom: '1rem', scrollSnapType: 'x mandatory', scrollbarWidth: 'thin' }}>
                        {[
                            { before: before1, after: after1 },
                            { before: before2, after: after2 },
                            { before: before3, after: after3 },
                            { before: before4, after: after4 },
                            { before: before5, after: after5 },
                        ].map((pair, index) => (
                            <div key={index} className="premium-card" style={{ flex: '0 0 320px', scrollSnapAlign: 'start', position: 'relative', height: '350px', backgroundColor: '#eaeaea', padding: 0 }}>
                                <BeforeAfterSlider
                                    beforeImage={pair.before}
                                    afterImage={pair.after}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Why Choose Us */}
            <section className="section-padding" style={{ paddingTop: '3rem' }}>
                <div className="container">
                    <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div style={{ padding: '2rem' }}>
                            <h2 className="mb-3">Why Choose SKYN.CLIN?</h2>
                            <p className="mb-4" style={{ color: 'var(--color-text-light)' }}>
                                We combine medical expertise with an artistic eye to deliver stunning, natural-looking results.
                                SKYN.CLIN, a home clinic in Surrey, Staines, offers a sanctuary of luxury and privacy.
                            </p>
                            <ul style={{ listStyle: 'none' }}>
                                {[
                                    'Expert-led treatments',
                                    'Award-winning clinic',
                                    'Premium, FDA-approved products',
                                    'Bespoke, personalized care'
                                ].map((item, i) => (
                                    <li key={i} className="mb-2" style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: '500' }}>
                                        <span style={{ color: 'var(--color-accent)' }}>✓</span> {item}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-4">
                                <Link to="/about" className="btn btn-outline">Read Our Story</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Testimonials */}
            <section className="section-padding" style={{ backgroundColor: '#F5F0EA' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <p style={{ fontSize: '0.72rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#8a7e72', marginBottom: '0.75rem', fontFamily: 'var(--font-body)' }}>Google Reviews</p>
                        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: '400', margin: 0 }}>What Our Happy Clients Say</h2>
                        <div style={{ color: '#FFD700', fontSize: '1.1rem', marginTop: '0.5rem', letterSpacing: '2px' }}>★★★★★</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {[
                            {
                                name: 'Khushi',
                                info: '7 reviews',
                                time: '2 months ago',
                                stars: 5,
                                text: 'I only trust Supreena with my skin. She is always honest, professional, and takes great care and attention with every treatment. She makes the whole experience so enjoyable and always ensures I feel comfortable and well looked after. I truly value her advice and expertise, and I would highly recommend her to anyone looking for exceptional care and results.'
                            },
                            {
                                name: 'Ari Kaur',
                                info: '6 reviews · 1 photo',
                                time: '3 weeks ago',
                                stars: 5,
                                text: 'The results from laser hair removal that I have seen with Supreena have been amazing. As someone with PCOS my hair has always been an insecurity of mine and Supreena has made me feel not only comfortable whilst getting treatment but I also feel a lot more confident in my skin today because of her expertise.'
                            },
                            {
                                name: 'Sukhdeep Kaur',
                                info: '3 reviews',
                                time: '4 months ago',
                                stars: 4,
                                text: 'I am always having an amazing experience at skin.clin everytime I visit. I have been seeing Spreena from last 2 years and she is very professional and explains each step of the treatment. I had hydra facial and derma abrasions facial and results are extremely positive. The whole experience is relaxing from start to finish. I would highly recommend Skyn clin and I will definitely be a forever customer. Thank you very much'
                            }
                        ].map((review, i) => (
                            <div key={i} style={{
                                backgroundColor: '#FFFFFF',
                                borderRadius: '16px',
                                padding: '1.75rem',
                                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '1rem'
                            }}>
                                {/* Header: avatar + name */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                    <div style={{
                                        width: '42px',
                                        height: '42px',
                                        borderRadius: '50%',
                                        backgroundColor: '#B76E79',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#fff',
                                        fontFamily: 'var(--font-body)',
                                        fontWeight: '600',
                                        fontSize: '1rem',
                                        flexShrink: 0
                                    }}>
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p style={{ fontFamily: 'var(--font-body)', fontWeight: '600', fontSize: '0.92rem', color: '#1a1a1a', margin: 0 }}>{review.name}</p>
                                        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#8a7e72', margin: 0 }}>{review.info}</p>
                                    </div>
                                    {/* Google G icon */}
                                    <svg style={{ marginLeft: 'auto', flexShrink: 0 }} width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                </div>
                                {/* Stars + time */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ color: '#FFD700', fontSize: '1rem', letterSpacing: '1px' }}>
                                        {'★'.repeat(review.stars)}{'☆'.repeat(5 - review.stars)}
                                    </span>
                                    <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.75rem', color: '#8a7e72' }}>{review.time}</span>
                                </div>
                                {/* Review text */}
                                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: '#4a4440', lineHeight: '1.75', margin: 0 }}>
                                    {review.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


        </div>
    );
};

export default HomePage;
