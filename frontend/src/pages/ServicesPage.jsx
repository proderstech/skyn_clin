import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
    const serviceCategories = [
        {
            category: "Signature Facials",
            options: [
                { name: "Mixology Facial", price: "£44 / Course of 3: £120", duration: "1 hr" },
                { name: "Microdermabrasion", price: "£40 / Course of 3: £114", duration: "30 min" },
                { name: "Hydrafacial", price: "£75 / Course of 3: £210", duration: "1 hr" },
                { name: "Dermaplaning", price: "£35 / Course of 3: £126", duration: "50 min" },
                { name: "Blueberry Bliss Facial", price: "£70 / Course of 3: £204", duration: "1 hr" },
                { name: "Pumpkin Renewal Facial", price: "£70 / Course of 3: £204", duration: "1 hr" },
                { name: "Glass Skin Ritual", price: "£80 / Course of 3: £210", duration: "1 hr" },
                { name: "Velvet Skin Facial", price: "£65 / Course of 3: £174", duration: "1 hr" },
                { name: "Sculpt & Glow Facial", price: "£80 / Course of 3: £210", duration: "1 hr" },
            ]
        },
        {
            category: "Advanced Skin Treatments",
            options: [
                { name: "Dermapen", price: "£85 / Course of 3: £245", duration: "1 hr" },
                { name: "Dermapen with Infini", price: "£95 / Course of 3: £270", duration: "1 hr" },
                { name: "Dermapen with Exosomes", price: "£125", duration: "1 hr" },
                { name: "Dermaroller", price: "£95 / Course of 3: £255", duration: "1 hr 15 min" },
                { name: "Bio-Spicule", price: "£150 / Course of 3: £350", duration: "30 min" },
            ]
        },
        {
            category: "Chemical Peels & Pigmentation",
            options: [
                { name: "Mesoestetic Cosmelan Peel", price: "£800", duration: "1 hr 30 min" },
                { name: "DermaQuest Peel", price: "£85 / Course of 3: £225", duration: "45 min" },
                { name: "Superblend Peel", price: "£150", duration: "45 min" },
                { name: "Bio-RePeel", price: "£119", duration: "45 min" },
                { name: "PRX-T33", price: "£89", duration: "45 min" },
            ]
        },
        {
            category: "Skin Boosters & Polynucleotides",
            options: [
                { name: "Profhilo", price: "£150 / Course of 3: £360", duration: "1 hr 15 min" },
                { name: "Rejuran", price: "£160", duration: "1 hr 15 min" },
                { name: "Plinest", price: "£129", duration: "1 hr 15 min" },
                { name: "Aquabooster", price: "£84 / Course of 3: £327", duration: "1 hr 30 min" },
                { name: "Ejal40", price: "£120 / Course of 3: £210", duration: "30 min" },
                { name: "Plinest Eye", price: "£109 / Course of 3: £297", duration: "30 min" },
                { name: "Lumi Eye", price: "£85 / Course of 3: £236", duration: "30 min" },
                { name: "Iluma Luna", price: "£85 / Course of 3: £237", duration: "30 min" },
                { name: "Infini Eye Booster", price: "£109 / Course of 3: £297", duration: "30 min" },
            ]
        },
        {
            category: "Skin Tightening & Lifting",
            options: [
                { name: "HIFU - 1 Area", price: "£75", duration: "45 min" },
                { name: "HIFU - 2 Areas", price: "£120", duration: "1 hr" },
                { name: "Radio Frequency Facial", price: "£58 / Course of 3: £156", duration: "1 hr 30 min" },
                { name: "Premium Radio Frequency Facial", price: "£75 / Course of 3: £210", duration: "1 hr 30 min" },
                { name: "Laser Skin Tightening", price: "£79", duration: "45 min" },
            ]
        },
        {
            category: "Advanced Blemish Removal",
            options: [
                { name: "Skin Tag Removal", price: "From £49", duration: "30 min" },
                { name: "Mole Removal", price: "From £120", duration: "1 hr" },
                { name: "Thread Vein Removal", price: "From £89", duration: "1 hr 5 min" },
                { name: "DPN Removal", price: "From £39", duration: "30 min" },
                { name: "Milia Removal", price: "From £49", duration: "30 min" },
            ]
        },
        {
            category: "Anti-Wrinkle & Dermal Fillers",
            options: [
                { name: "Anti-Wrinkle - 1 Area", price: "£130", duration: "30 min" },
                { name: "Anti-Wrinkle - 2 Areas", price: "£140", duration: "30 min" },
                { name: "Anti-Wrinkle - 3 Areas", price: "£150", duration: "30 min" },
                { name: "Lip Filler - 1 ml", price: "£119", duration: "30 min" },
                { name: "Marionette Line Filler - 1 ml", price: "£150", duration: "30 min" },
                { name: "Chin Filler - 1 ml", price: "£120", duration: "30 min" },
                { name: "Nasolabial Folds Filler - 1 ml", price: "£150", duration: "30 min" },
            ]
        },
        {
            category: "Electrolysis Hair Removal",
            options: [
                { name: "Electrolysis - up to 5 minutes", price: "£10", duration: "15 min" },
                { name: "Electrolysis - 15 minutes", price: "£27", duration: "15 min" },
                { name: "Electrolysis - 30 minutes", price: "£34.50", duration: "30 min" },
                { name: "Electrolysis - 60 minutes", price: "£67", duration: "1 hr" },
            ]
        },
        {
            category: "Back Treatments",
            options: [
                { name: "Bio-Spicule - Full Back", price: "£175", duration: "1 hr" },
                { name: "Chemical Peel - Full Back", price: "£93", duration: "45 min" },
                { name: "Microdermabrasion - Full Back", price: "£27", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Face",
            options: [
                { name: "Upper lip", price: "£10 / Course of 3: £24", duration: "15 min" },
                { name: "Chin", price: "£10 / Course of 3: £24", duration: "15 min" },
                { name: "Mid-brow", price: "£7 / Course of 3: £17", duration: "15 min" },
                { name: "Sideburns", price: "£15 / Course of 3: £38", duration: "15 min" },
                { name: "Neck", price: "£15 / Course of 3: £38", duration: "30 min" },
                { name: "Cheeks", price: "£15 / Course of 3: £38", duration: "15 min" },
                { name: "Ears", price: "£8 / Course of 3: £19.50", duration: "30 min" },
                { name: "Jawline", price: "£15 / Course of 3: £38", duration: "30 min" },
                { name: "Female beard area", price: "£32 / Course of 3: £78", duration: "30 min" },
                { name: "Full face including forehead", price: "£35 / Course of 3: £87", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Upper Body",
            options: [
                { name: "Full arms", price: "£40 / Course of 3: £96", duration: "30 min" },
                { name: "Underarms", price: "£23 / Course of 3: £45", duration: "30 min" },
                { name: "Chest", price: "£42 / Course of 3: £98", duration: "30 min" },
                { name: "Stomach", price: "£42 / Course of 3: £98", duration: "45 min" },
                { name: "Full back", price: "£63 / Course of 3: £151", duration: "55 min" },
                { name: "Lower back", price: "£38 / Course of 3: £96", duration: "30 min" },
                { name: "Belly box", price: "£15 / Course of 3: £38", duration: "15 min" },
                { name: "Nipples", price: "£15 / Course of 3: £38", duration: "15 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Lower Body",
            options: [
                { name: "Full legs", price: "£60 / Course of 3: £156", duration: "45 min" },
                { name: "Half legs", price: "£38 / Course of 3: £105", duration: "45 min" },
                { name: "Feet", price: "£10 / Course of 3: £21", duration: "30 min" },
                { name: "Bikini line", price: "£25 / Course of 3: £60", duration: "30 min" },
                { name: "Buttocks", price: "£32 / Course of 3: £84", duration: "30 min" },
                { name: "Brazilian extended", price: "£42 / Course of 3: £114", duration: "30 min" },
                { name: "Hollywood extended", price: "£45 / Course of 3: £114", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Packages",
            options: [
                { name: "Full body", price: "£120 / Course of 3: £255", duration: "2 hr 30 min" },
                { name: "Full body with face", price: "£150 / Course of 3: £315", duration: "2 hr 45 min" },
                { name: "Full legs, arms & underarms", price: "£95 / Course of 3: £240", duration: "2 hr" },
                { name: "Full arms, legs, underarms & any bikini", price: "£100 / Course of 3: £245", duration: "2 hr 15 min" },
                { name: "Half legs, underarms & any bikini", price: "£85 / Course of 3: £219", duration: "1 hr 45 min" },
                { name: "Half legs, arms, underarms & any bikini", price: "£90 / Course of 3: £228", duration: "2 hr" },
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
                            <h2 style={{ borderBottom: '1px solid var(--color-border, #e0e0e0)', paddingBottom: '10px', marginBottom: '20px', fontSize: '1.8rem', color: '#111111', fontWeight: '600' }}>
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
