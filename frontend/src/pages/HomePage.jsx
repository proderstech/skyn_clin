import React, { useState } from 'react';
import { Link } from 'react-router-dom';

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

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    const faqs = [
        {
            question: "Is the initial consultation really free?",
            answer: "Yes, our comprehensive initial consultation is completely free. We believe in understanding your unique needs before recommending any treatments."
        },
        {
            question: "Are your treatments safe?",
            answer: "Absolutely. All our treatments are performed by qualified medical professionals using FDA-approved equipment and premium products in a sterile, clinical environment."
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
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">A Little <strong>Luxury</strong> for Your Skin. Laser and Aesthetics <strong>Staines</strong></h1>
                        <p className="hero-subtitle">
                            A female only clinic based in a private home setting delivering regenerative skin treatments, blemish removal, subtle aesthetic enhancements and laser hair removal in the heart of
                            <br></br>Stanwell, Staines.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/consultation" className="btn btn-primary">Book Free Consultation</Link>
                            <a href="https://wa.me/447123456789" target="_blank" rel="noopener noreferrer" className="btn btn-outline">WhatsApp Now</a>
                        </div>
                    </div>
                </div>
                <img
                    src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=1200"
                    alt="Luxury Clinic"
                    className="hero-image"
                />
            </section>

            {/* 2. Featured Services */}
            <section className="section-padding bg-light" style={{ paddingBottom: '3rem' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="mb-2">Signature Services</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>Tailored treatments for your aesthetic goals</p>
                    </div>

                    <div className="services-list text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {[
                                'Laser Hair Removal',
                                'Electrolysis',
                                'Skin tag and DPN Removal',
                                'Pigmentation and scar',
                                'Skin Tightening',
                                'Back rejuvenation'
                            ].map((item, index) => (
                                <li key={index} style={{
                                    fontSize: '1.5rem',
                                    padding: '1.2rem 0',
                                    borderBottom: index === 5 ? 'none' : '1px solid rgba(0,0,0,0.05)',
                                    fontFamily: 'var(--font-heading)',
                                    color: 'var(--color-text)'
                                }}>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="text-center" style={{ marginTop: '3rem' }}>
                        <Link to="/services" className="btn btn-primary">View All Services</Link>
                    </div>
                </div>
            </section>

            {/* 3. Results Gallery (Before/After placeholder) */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-secondary)' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2>Real Results</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>Swipe to see the SkynClin difference</p>
                    </div>
                    <div style={{ display: 'flex', overflowX: 'auto', gap: '2rem', paddingBottom: '1rem', scrollSnapType: 'x mandatory', scrollbarWidth: 'thin' }}>
                        {[1, 2, 3, 4, 5].map((item) => (
                            <div key={item} className="premium-card" style={{ flex: '0 0 320px', scrollSnapAlign: 'start', position: 'relative', height: '350px', backgroundColor: '#eaeaea', padding: 0 }}>
                                <BeforeAfterSlider 
                                    beforeImage="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=400&h=400"
                                    afterImage="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=400&h=400"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Why Choose Us */}
            <section className="section-padding" style={{ paddingTop: '3rem' }}>
                <div className="container">
                    <div className="grid-2 align-items-center">
                        <div className="about-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=800" alt="Clinic Team" style={{ width: '100%', height: '500px', objectFit: 'cover' }} />
                        </div>
                        <div style={{ padding: '2rem' }}>
                            <h2 className="mb-3">Why Choose SKYN.CLIN?</h2>
                            <p className="mb-4" style={{ color: 'var(--color-text-light)' }}>
                                We combine medical expertise with an artistic eye to deliver stunning, natural-looking results.
                                Our boutique clinic in London offers a sanctuary of luxury and privacy.
                            </p>
                            <ul style={{ listStyle: 'none' }}>
                                {[
                                    'Doctor-led treatments',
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
            <section className="section-padding">
                <div className="container text-center">
                    <h2 className="mb-5">Client Experiences</h2>
                    <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div style={{ color: 'var(--color-accent)', fontSize: '3rem', lineHeight: '1', marginBottom: '1rem' }}>"</div>
                        <h3 style={{ fontStyle: 'italic', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: '400' }}>
                            The most professional and luxurious clinic I've ever visited. The results are incredibly natural, and the team made me feel completely at ease.
                        </h3>
                        <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', fontWeight: '600' }}>— Sarah Jenkins, London</p>
                        <div style={{ color: '#FFD700', marginTop: '1rem', fontSize: '1.2rem' }}>★★★★★</div>
                    </div>
                </div>
            </section>

            {/* 6. FAQ */}
            <section className="section-padding bg-light">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="text-center mb-5">
                        <h2>Frequently Asked Questions</h2>
                    </div>
                    <div>
                        {faqs.map((faq, index) => (
                            <div key={index} style={{ borderBottom: '1px solid #eaeaea', padding: '1.5rem 0' }}>
                                <button
                                    onClick={() => toggleFaq(index)}
                                    style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', fontSize: '1.1rem', fontWeight: '500', color: 'var(--color-text)' }}
                                >
                                    {faq.question}
                                    <span style={{ fontSize: '1.5rem', color: 'var(--color-accent)', transform: activeFaq === index ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s' }}>+</span>
                                </button>
                                <div style={{
                                    maxHeight: activeFaq === index ? '200px' : '0',
                                    overflow: 'hidden',
                                    transition: 'max-height 0.3s ease',
                                    color: 'var(--color-text-light)',
                                    marginTop: activeFaq === index ? '1rem' : '0'
                                }}>
                                    {faq.answer}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Final CTA */}
            <section className="section-padding text-center" style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-light) 100%)', color: 'white' }}>
                <div className="container">
                    <h2 style={{ color: 'white' }} className="mb-3">Ready to reveal your best self?</h2>
                    <p className="mb-4" style={{ opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem' }}>
                        Join thousands of satisfied clients who have transformed their confidence with SkynClin.
                    </p>
                    <Link to="/consultation" className="btn" style={{ backgroundColor: 'white', color: 'var(--color-accent)' }}>Book Your Free Consultation</Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
