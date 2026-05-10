import React from 'react';

const AboutPage = () => {
    return (
        <div className="about-page" style={{ paddingTop: '80px' }}>
            {/* Header */}
            <section className="section-padding text-center bg-light">
                <div className="container">
                    <h1 className="mb-3">Our Story</h1>
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                        Welcome to SkynClin, Mayfair's sanctuary for bespoke aesthetic enhancements. 
                        We believe that true beauty is about confidence, artistry, and medical excellence.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding">
                <div className="container">
                    <div className="grid-2 align-items-center">
                        <div>
                            <h2 className="mb-4">The SkynClin Philosophy</h2>
                            <p className="mb-3" style={{ color: 'var(--color-text-light)' }}>
                                Founded in 2018, SkynClin was born out of a desire to elevate the standard of aesthetic treatments in London. 
                                Our mission is simple: to provide natural-looking, transformative results using the safest, most advanced medical techniques available.
                            </p>
                            <p className="mb-4" style={{ color: 'var(--color-text-light)' }}>
                                We envision a world where cosmetic enhancements are synonymous with elegance, safety, and empowerment. 
                                Every treatment plan is uniquely crafted because your beauty is uniquely yours.
                            </p>
                            <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-primary)', borderLeft: '4px solid var(--color-accent)', fontStyle: 'italic', fontWeight: '500' }}>
                                "Our goal is not to change how you look, but to restore how you feel."
                            </div>
                        </div>
                        <div className="about-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Clinic Interior" style={{ width: '100%', height: '500px', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="section-padding bg-light">
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="mb-2">Meet Our Experts</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>A curated team of industry-leading medical professionals.</p>
                    </div>
                    <div className="grid-3">
                        {[
                            { name: 'Dr. Elena Rostova', role: 'Medical Director & Founder', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400' },
                            { name: 'Sarah Jenkins, RN', role: 'Senior Aesthetic Nurse', img: 'https://images.unsplash.com/photo-1594824432258-2936746f332c?auto=format&fit=crop&q=80&w=400' },
                            { name: 'Marcus Sterling', role: 'Advanced Skin Specialist', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400' }
                        ].map((member, index) => (
                            <div className="premium-card text-center" key={index} style={{ padding: '2rem' }}>
                                <img src={member.img} alt={member.name} style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1.5rem' }} />
                                <h3>{member.name}</h3>
                                <p style={{ color: 'var(--color-accent)', fontWeight: '500', fontSize: '0.9rem' }}>{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications & Trust */}
            <section className="section-padding text-center">
                <div className="container">
                    <h2 className="mb-4">Excellence You Can Trust</h2>
                    <p className="mb-5" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-light)' }}>
                        We adhere to the highest clinical standards and are proud to be recognized by leading medical aesthetics boards.
                    </p>
                    
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', opacity: 0.8 }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>🏅</div>
                            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>CQC Registered</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>✨</div>
                            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>Save Face Accredited</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>🎓</div>
                            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>BAMC Member</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '3rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>⭐</div>
                            <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>5-Star Rated</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
