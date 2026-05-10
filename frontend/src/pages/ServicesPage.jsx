import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
    const services = [
        {
            title: "Laser Hair Removal",
            desc: "Achieve smooth, hair-free skin permanently with our medical-grade laser technology. Safe for all skin types.",
            price: "From £50",
            img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "Advanced Facials",
            desc: "Bespoke facial treatments designed to deeply cleanse, exfoliate, and hydrate, restoring your natural, youthful glow.",
            price: "From £85",
            img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "Skin Treatments",
            desc: "Targeted medical aesthetic solutions for acne, rosacea, pigmentation, and anti-aging. Curated by expert dermatologists.",
            price: "Consultation Required",
            img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "Luxury Hair Cutting",
            desc: "Precision cutting and styling by senior directors, including a nourishing scalp massage and premium wash.",
            price: "From £65",
            img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "HD Eyebrows",
            desc: "Custom brow mapping, tinting, and shaping to frame your face perfectly and enhance your natural features.",
            price: "From £35",
            img: "https://images.unsplash.com/photo-1512413914619-338101a0f968?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "Premium Waxing",
            desc: "Gentle and effective hair removal using luxury hot wax formulas designed for sensitive skin.",
            price: "From £20",
            img: "https://images.unsplash.com/photo-1580911275990-23b03f0b2f52?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "Bridal Packages",
            desc: "Comprehensive beauty prep for your big day, including hair, skin, and makeup consultations over multiple sessions.",
            price: "Bespoke Pricing",
            img: "https://images.unsplash.com/photo-1595956553066-fe24a8c33395?auto=format&fit=crop&q=80&w=600"
        },
        {
            title: "Aesthetic Injectables",
            desc: "Subtle enhancements using premium dermal fillers and anti-wrinkle injections to restore volume and smooth lines.",
            price: "From £150",
            img: "https://images.unsplash.com/photo-1606335191060-1e5b15959954?auto=format&fit=crop&q=80&w=600"
        }
    ];

    return (
        <div className="services-page" style={{ paddingTop: '80px' }}>
            {/* Header */}
            <section className="section-padding bg-light text-center">
                <div className="container">
                    <h1 className="mb-3">Our Luxury Treatments</h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-light)' }}>
                        Discover our comprehensive range of cosmetic and aesthetic services. 
                        Each treatment is personalized to help you achieve your unique beauty goals in our premium London clinic.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="section-padding">
                <div className="container">
                    <div className="grid-4">
                        {services.map((service, index) => (
                            <div className="premium-card service-card" key={index}>
                                <div className="service-card-img-wrap">
                                    <img src={service.img} alt={service.title} className="service-card-img" />
                                </div>
                                <div className="service-card-body">
                                    <h3 className="service-card-title">{service.title}</h3>
                                    <p className="service-card-desc">{service.desc}</p>
                                    <div className="service-card-footer mt-3">
                                        <span className="service-price">{service.price}</span>
                                        <Link to="/consultation" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.8rem' }}>Book Now</Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding text-center" style={{ backgroundColor: 'var(--color-primary)' }}>
                <div className="container">
                    <h2 className="mb-3">Not sure what you need?</h2>
                    <p className="mb-4" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text)' }}>
                        Book a complimentary consultation with one of our aesthetic experts to discuss your goals and create a bespoke treatment plan.
                    </p>
                    <Link to="/consultation" className="btn btn-outline" style={{ borderColor: 'var(--color-text)', color: 'var(--color-text)' }}>Book Free Consultation</Link>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;
