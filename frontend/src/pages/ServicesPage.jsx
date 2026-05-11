import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
    const serviceCategories = [
        {
            category: "Laser Hair Removal Upper Body",
            options: [
                { name: "Underarms", price: "£15.00", duration: "30 min" },
                { name: "Full Arms", price: "£28.00", duration: "30 min" },
                { name: "Chest", price: "£32.00", duration: "30 min" },
                { name: "Stomach", price: "£32.00", duration: "45 min" },
                { name: "Full back", price: "£48.00", duration: "55 min" },
                { name: "Lower Back", price: "£32.00", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal Lower Body",
            options: [
                { name: "Half Legs", price: "£30.00", duration: "45 min" },
                { name: "Feet", price: "£10.00", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal Face",
            options: [
                { name: "Upperlip", price: "£7.00", duration: "15 min" },
                { name: "Chin", price: "£7.00", duration: "15 min" },
                { name: "Midbrow", price: "£4.00", duration: "15 min" },
                { name: "Side Burns", price: "£10.00", duration: "15 min" },
                { name: "Neck", price: "£10.00", duration: "30 min" },
                { name: "Cheeks", price: "£10.00", duration: "15 min" },
                { name: "Ears", price: "£5.00", duration: "30 min" },
                { name: "Jawline", price: "£10.00", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal Bikini",
            options: [
                { name: "Bikini Line", price: "£15.00", duration: "30 min" },
                { name: "Buttocks", price: "£19.00", duration: "30 min" },
                { name: "Brazillian", price: "£57.00", duration: "30 min" },
                { name: "Hollywood Extended", price: "£27.00", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal Packages",
            options: [
                { name: "Full Legs Full Arms Any Bikini and Underarms", price: "£77.00", duration: "2 hr 15 min" },
                { name: "Full Legs Any Bikini Underarms", price: "£67.00", duration: "1 hr 45 min" },
                { name: "Full Face", price: "£28.00", duration: "30 min" },
                { name: "Female Beard Area", price: "£25.00", duration: "30 min" },
                { name: "Female Full Body", price: "£87.00", duration: "2 hr 30 min" },
            ]
        },
        {
            category: "Skin Treatments",
            options: [
                { name: "Mixology Facial", price: "£43.00", duration: "1 hr" },
                { name: "Radio Frequency Facial", price: "£48.00", duration: "1 hr 30 min" },
                { name: "LED Facial", price: "£28.00", duration: "30 min" },
                { name: "Acne Facial", price: "£38.00", duration: "45 min" },
                { name: "Hydrating Facial", price: "£46.00", duration: "1 hr" },
                { name: "Microdermabrasion", price: "£38.00", duration: "50 min" },
                { name: "Dermaplaning", price: "£25.00", duration: "50 min" },
                { name: "LED+Micro+RF", price: "£58.00", duration: "2 hr" },
                { name: "Dermaquest Chemical Peel", price: "£75.00", duration: "45 min" },
                { name: "Cosmelan Peel", price: "£800.00", duration: "1 hr 30 min" },
                { name: "Medik8 Peel", price: "£55.00", duration: "45 min" },
                { name: "Bio-Repeel with dermapen", price: "£113.00", duration: "1 hr 15 min" },
                { name: "Dermapen", price: "£75.00", duration: "1 hr" },
                { name: "Meso-Solution Needling", price: "£95.00", duration: "1 hr" },
                { name: "Dermaroller Needling", price: "£85.00", duration: "1 hr 15 min" },
                { name: "Numbing Cream", price: "£10.00", duration: "30 min" },
                { name: "Dermapen with Exosomes", price: "£125.00", duration: "1 hr 15 min" },
                { name: "Bio-Spicule", price: "£150.00", duration: "30 min" },
            ]
        },
        {
            category: "Back Treatments",
            options: [
                { name: "Microdermabrasion", price: "£27.00", duration: "30 min" },
                { name: "Blackhead Removal", price: "£24.00", duration: "45 min" },
                { name: "Back Peel", price: "£98.00", duration: "45 min" },
            ]
        },
        {
            category: "Skin Injectables",
            options: [
                { name: "Profhilo", price: "£150.00", duration: "1 hr 15 min" },
                { name: "Rejuran", price: "£120.00", duration: "1 hr 15 min" },
                { name: "Aquabooster", price: "£84.00", duration: "1 hr 30 min" },
                { name: "Plinest Eye", price: "£109.00", duration: "30 min" },
                { name: "Lumi Eye", price: "£75.00", duration: "30 min" },
                { name: "Polynucleotide Eye", price: "£75.00", duration: "30 min" },
                { name: "Ameela Eye - 1ML injectable Treatment", price: "£139.00", duration: "30 min" },
                { name: "Newest 2ML - face Polynucleotide", price: "£140.00", duration: "55 min" },
            ]
        },
        {
            category: "Anti Wrinkle + Fillers",
            options: [
                { name: "Anti Wrinkle 1 area", price: "£120.00", duration: "30 min" },
                { name: "Anti Wrinkle 2x Area", price: "£130.00", duration: "30 min" },
                { name: "Anti Wrinkle 3 x Area", price: "£150.00", duration: "30 min" },
                { name: "Nasolabial Folds (1ML)", price: "£150.00", duration: "30 min" },
                { name: "Marionette Lines 1ML", price: "£150.00", duration: "30 min" },
                { name: "Lips 1ML", price: "£89.00", duration: "30 min" },
                { name: "Chin", price: "£120.00", duration: "30 min" },
            ]
        },
        {
            category: "Electrolysis Hair Removal",
            options: [
                { name: "Up to 5 Minutes", price: "£10.00", duration: "15 min" },
                { name: "15 minutes", price: "£27.00", duration: "15 min" },
                { name: "30 minutes", price: "£34.50", duration: "30 min" },
                { name: "60 Minutes", price: "£67.00", duration: "1 hr" },
            ]
        },
        {
            category: "Skin Blemish Removal",
            options: [
                { name: "Skin Tag Removal", price: "From £49", duration: "30 min" },
                { name: "Mole Removal", price: "From £89", duration: "1 hr" },
                { name: "Thread Vein Removal", price: "From £89", duration: "1 hr 5 min" },
                { name: "Dermatosis Papulosa Nigra Removal", price: "From £39", duration: "30 min" },
                { name: "Millia Removal", price: "From £20", duration: "45 min" },
                { name: "Blood Spot Removal", price: "From £20", duration: "30 min" },
                { name: "Xanthelasma Removal", price: "Variable", duration: "1 hr" },
            ]
        },
        {
            category: "Consultation",
            options: [
                { name: "Skin Consultation", price: "Price varies", duration: "30 min" },
                { name: "Laser Hair Removal Consultation", price: "Price varies", duration: "30 min" },
            ]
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

            {/* Services List */}
            <section className="section-padding">
                <div className="container" style={{ maxWidth: '800px' }}>
                    {serviceCategories.map((category, idx) => (
                        <div key={idx} className="mb-5">
                            <h2 style={{ borderBottom: '1px solid var(--color-border, #e0e0e0)', paddingBottom: '10px', marginBottom: '20px', fontSize: '1.8rem', color: 'var(--color-primary, #1a1a1a)' }}>
                                {category.category}
                            </h2>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                {category.options.map((option, optIdx) => (
                                    <li key={optIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                        <div style={{ flex: 1 }}>
                                            <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '500', color: 'var(--color-text, #333)' }}>{option.name}</h4>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--color-text-light, #777)', marginTop: '4px', display: 'inline-block' }}>{option.duration}</span>
                                        </div>
                                        <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                            <span style={{ fontWeight: '600', fontSize: '1.1rem', color: 'var(--color-text, #333)' }}>{option.price}</span>
                                            <Link to="/consultation" state={{ serviceCategory: category.category }} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Book</Link>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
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
