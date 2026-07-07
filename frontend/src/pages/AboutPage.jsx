import React from 'react';

const AboutPage = () => {
    return (
        <div className="about-page" style={{ paddingTop: '100px', paddingBottom: '3rem' }}>
            {/* Header */}
            <section className="text-center bg-light" style={{ padding: '4rem 0' }}>
                <div className="container">
                    <h1 className="mb-3">About SKYN.CLIN</h1>
                    <p style={{ maxWidth: '800px', margin: '0 auto 1.5rem', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                        At SKYN.CLIN, skincare is more than a treatment—it’s a personalised experience designed to restore confidence and reveal your healthiest skin.
                    </p>
                    <p style={{ maxWidth: '800px', margin: '0 auto 1.5rem', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                        With over 13 years of experience in the beauty and aesthetics industry, I have built my clinic on expertise, trust, and genuine client care. Unlike fast-paced salon environments, every appointment is unhurried and tailored entirely to your individual skin concerns and goals. I believe exceptional results come from understanding your skin, not rushing the process.
                    </p>
                    <p style={{ maxWidth: '800px', margin: '0 auto 1.5rem', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                        My approach is hands-on, combining advanced skincare knowledge with a meticulous eye for detail to create bespoke treatment plans that deliver visible, long-lasting results. Whether you're looking to improve skin health, address specific concerns, or simply enjoy a moment of luxury and self-care, you'll receive one-to-one attention in a calm, private clinic environment.
                    </p>
                    <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                        At SKYN.CLIN, every treatment is performed with precision, passion, and a commitment to helping you feel confident in your own skin.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div className="grid-2 align-items-center">
                        <div>
                            <h2 className="mb-4">Our Mission</h2>
                            <p className="mb-4" style={{ color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                                To provide expert-led, personalised aesthetic treatments that enhance natural beauty, improve skin health, and help every client feel confident in their own skin.
                            </p>
                            <div style={{ padding: '1.5rem', backgroundColor: 'var(--color-primary)', borderLeft: '4px solid var(--color-accent)', fontStyle: 'italic', fontWeight: '500' }}>
                                "At SKYN.CLIN, your confidence is our priority. From consultation to aftercare, we are committed to delivering expert support, honest advice, and results-driven treatments you can trust."
                            </div>
                        </div>
                        <div className="about-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Clinic Interior" style={{ width: '100%', height: '500px', objectFit: 'cover' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialities */}
            <section className="bg-light" style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="mb-3">What We Specialise In</h2>
                        <p style={{ color: 'var(--color-text-light)', maxWidth: '600px', margin: '0 auto' }}>
                            Our treatment range includes:
                        </p>
                    </div>
                    <div className="grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        {[
                            'Laser Hair Removal',
                            'Skin Tag Removal',
                            'Botox',
                            'Electrolysis',
                            'Hydro-Dermabrasion',
                            'Dermal Fillers',
                            'Chemical Peels',
                            'Personalised Skin Consultations'
                        ].map((treatment, index) => (
                            <div className="premium-card text-center" key={index} style={{ padding: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{treatment}</h3>
                            </div>
                        ))}
                    </div>
                    <p className="text-center mt-5" style={{ color: 'var(--color-text-light)', fontWeight: '500' }}>
                        Every treatment is customised to your skin type, goals, and long-term skincare journey.
                    </p>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="mb-2">Why Choose SKYN.CLIN</h2>
                    </div>
                    <div className="grid-2">
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                            <h3 className="mb-3" style={{ color: 'var(--color-accent)' }}>Expert-Led Care</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>Our experienced specialists deliver safe, professional, and personalised treatment plans.</p>
                        </div>
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                            <h3 className="mb-3" style={{ color: 'var(--color-accent)' }}>Advanced Technology</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>We use industry-leading equipment and proven techniques to ensure effective results.</p>
                        </div>
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                            <h3 className="mb-3" style={{ color: 'var(--color-accent)' }}>Personalised Experience</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>No two clients are the same — every consultation and treatment plan is tailored specifically for you.</p>
                        </div>
                        <div style={{ padding: '2rem', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                            <h3 className="mb-3" style={{ color: 'var(--color-accent)' }}>Trusted Results</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>Our focus is on natural-looking, confidence-boosting outcomes.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Visit & Contact */}
            <section className="bg-light text-center" style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div className="grid-2" style={{ maxWidth: '800px', margin: '0 auto', gap: '3rem' }}>
                        <div>
                            <h2 className="mb-4">Visit Our Clinic</h2>
                            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍</div>
                            <h3 className="mb-2" style={{ fontSize: '1.2rem' }}>Clinic Address</h3>
                            <p style={{ color: 'var(--color-text-light)' }}>
                                Mountsfield Close, Stanwell,<br />
                                Staines, GB, TW19 6AP
                            </p>
                        </div>
                        <div>
                            <h2 className="mb-4">Contact Us</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
                                <div>
                                    <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📞</div>
                                    <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0' }}>Phone</h3>
                                    <p style={{ color: 'var(--color-text-light)', margin: 0 }}>07700 156621</p>
                                </div>
                                <div>
                                    <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✉️</div>
                                    <h3 style={{ fontSize: '1.1rem', margin: '0 0 0.5rem 0' }}>Email</h3>
                                    <p style={{ color: 'var(--color-text-light)', margin: 0 }}>supreena@skynclin.info</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-5 pt-4" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
                        <h2 className="mb-3">Our Promise</h2>
                        <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--color-text-light)', fontSize: '1.1rem' }}>
                            At SKYN.CLIN, your confidence is our priority.<br />
                            From consultation to aftercare, we are committed to delivering expert support, honest advice, and results-driven treatments you can trust.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
