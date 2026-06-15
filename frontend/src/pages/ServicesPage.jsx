import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
    const serviceCategories = [
        {
            category: "Laser Hair Removal - Face",
            options: [
                { name: "Upperlip", price: "£10.00 / Course of 3: £24.00", duration: "15 min" },
                { name: "Chin", price: "£10.00 / Course of 3: £24.00", duration: "15 min" },
                { name: "Midbrow", price: "£7.00 / Course of 3: £17.00", duration: "15 min" },
                { name: "Side Burns", price: "£15.00 / Course of 3: £38.00", duration: "15 min" },
                { name: "Neck", price: "£15.00 / Course of 3: £38.00", duration: "30 min" },
                { name: "Cheeks", price: "£15.00 / Course of 3: £38.00", duration: "15 min" },
                { name: "Ears", price: "£8.00 / Course of 3: £19.50", duration: "30 min" },
                { name: "Jawline", price: "£15.00 / Course of 3: £38.00", duration: "30 min" },
                { name: "Female Beard Area", price: "£32.00 / Course of 3: £84.00", duration: "30 min" },
                { name: "Full Face incl Forehead", price: "£35.00 / Course of 3: £96.00", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Upper Body",
            options: [
                { name: "Full Arms", price: "£40.00 / Course of 3: £96.00", duration: "30 min" },
                { name: "Underarms", price: "£23.00 / Course of 3: £45.00", duration: "30 min" },
                { name: "Chest", price: "£42.00 / Course of 3: £98.00", duration: "30 min" },
                { name: "Stomach", price: "£42.00 / Course of 3: £98.00", duration: "45 min" },
                { name: "Full Back", price: "£63.00 / Course of 3: £151.00", duration: "55 min" },
                { name: "Lower Back", price: "£38.00 / Course of 3: £96.00", duration: "30 min" },
                { name: "Belly Box", price: "£15.00 / Course of 3: £38.00", duration: "15 min" },
                { name: "Nipples", price: "£15.00 / Course of 3: £38.00", duration: "15 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Lower Body",
            options: [
                { name: "Full Legs", price: "£60.00 / Course of 3: £156.00", duration: "45 min" },
                { name: "Half Legs", price: "£38.00 / Course of 3: £105.00", duration: "45 min" },
                { name: "Feet", price: "£10.00 / Course of 3: £21.00", duration: "30 min" },
                { name: "Bikini Line", price: "£25.00 / Course of 3: £60.00", duration: "30 min" },
                { name: "Buttocks", price: "£32.00 / Course of 3: £84.00", duration: "30 min" },
                { name: "Brazillian Extended", price: "£42.00 / Course of 3: £114.00", duration: "30 min" },
                { name: "Hollywood Extended", price: "£45.00 / Course of 3: £114.00", duration: "30 min" },
            ]
        },
        {
            category: "Laser Hair Removal - Full Body/Packages",
            options: [
                { name: "Full Body", price: "£120.00 / Course of 3: £295.00", duration: "2 hr 30 min" },
                { name: "Full Body with Face", price: "£150.00 / Course of 3: £358.00", duration: "2 hr 45 min" },
                { name: "Full Legs, Arms, Underarms", price: "£95.00 / Course of 3: £256.50", duration: "2 hr" },
                { name: "Full Arms, Legs, Underarms, Any Bikini", price: "£100.00 / Course of 3: £270.00", duration: "2 hr 15 min" },
                { name: "Half Legs, Underarms, Any Bikini", price: "£85.00 / Course of 3: £229.50", duration: "1 hr 45 min" },
                { name: "Half Legs, Arms, Underarms, Any Bikini", price: "£90.00 / Course of 3: £243.00", duration: "2 hr" },
            ]
        },
        {
            category: "Skin Treatments",
            options: [
                { name: "Mixology Facial", price: "£60.00 / Course of 3: £165.00", duration: "1 hr" },
                { name: "Radio Frequency Facial", price: "£65.00 / Course of 3: £180.00", duration: "1 hr 30 min" },
                { name: "Premium Facial RF Micro LED", price: "£75.00 / Course of 3: £210.00", duration: "1 hr 30 min" },
                { name: "Acne Facial", price: "£48.00 / Course of 3: £126.00", duration: "45 min" },
                { name: "Hydro-Dermafacial", price: "£85.00 / Course of 3: £225.00", duration: "1 hr" },
                { name: "Dermaplaning Facial", price: "£45.00", duration: "50 min" },
                { name: "Mini Microdermabrasion", price: "£38.00", duration: "30 min" },
                { name: "Back Microdermabrasion", price: "£35.00", duration: "30 min" },
                { name: "Cosmelan Chemical Peel", price: "£800.00", duration: "1 hr 30 min" },
                { name: "Dermapen", price: "£85.00 / Course of 3: £245.00", duration: "1 hr" },
                { name: "Dermaroller", price: "£110.00 / Course of 3: £290.00", duration: "1 hr 15 min" },
                { name: "CPROF Solution with Dermapen", price: "£94.00 / Course of 3: £270.00", duration: "1 hr" },
            ]
        },
        {
            category: "Injectables",
            options: [
                { name: "Profhilo", price: "£150.00", duration: "1 hr 15 min" },
                { name: "Rejuran", price: "£160.00", duration: "1 hr 15 min" },
                { name: "Plinest", price: "£129.00", duration: "1 hr 15 min" },
                { name: "Aquabooster", price: "£84.00", duration: "1 hr 30 min" },
                { name: "Plinest Eye", price: "£109.00", duration: "30 min" },
                { name: "Lumi Eye", price: "£85.00", duration: "30 min" },
                { name: "Polynucleotide Eye", price: "£129.00", duration: "30 min" },
                { name: "Anti Wrinkle 1 Area", price: "£160.00", duration: "30 min" },
                { name: "Anti Wrinkle 2 Area", price: "£180.00", duration: "30 min" },
                { name: "Anti Wrinkle 3 Area", price: "£199.00", duration: "30 min" },
                { name: "Lip Filler 1ML", price: "£119.00", duration: "30 min" },
                { name: "Marionette Line Filler 1ML", price: "£150.00", duration: "30 min" },
                { name: "Chin Filler 1ML", price: "£120.00", duration: "30 min" },
                { name: "Nasolabial Folds Filler 1ML", price: "£150.00", duration: "30 min" },
            ]
        },
        {
            category: "Electrolysis",
            options: [
                { name: "Up to 5 Minutes", price: "£10.00", duration: "15 min" },
                { name: "15 Minutes", price: "£27.00", duration: "15 min" },
                { name: "30 Minutes", price: "£34.50", duration: "30 min" },
                { name: "60 Minutes", price: "£67.00", duration: "1 hr" },
                { name: "Skin Tag Removal", price: "From £49", duration: "30 min" },
                { name: "Mole Removal", price: "From £89", duration: "1 hr" },
                { name: "Thread Vein Removal", price: "From £89", duration: "1 hr 5 min" },
                { name: "Dermatosis Papulosa Nigra Removal", price: "From £39", duration: "30 min" },
            ]
        },
        {
            category: "New Additional Skin Treatments",
            options: [
                { name: "HIFU 1 x Area", price: "£75.00", duration: "45 min" },
                { name: "HIFU 2 x Area", price: "£120.00", duration: "1 hr" },
                { name: "Bio-Spicule", price: "£150.00", duration: "30 min" },
                { name: "Superblend Peel", price: "£150.00", duration: "45 min" },
                { name: "Dermaquest Pumpkin Peel", price: "£85.00", duration: "45 min" },
                { name: "Dermaquest Melaquest Peel", price: "£85.00", duration: "45 min" },
                { name: "Dermaquest TCA Peel", price: "£85.00", duration: "45 min" },
                { name: "Bio-Repeel Face", price: "£119.00", duration: "45 min" },
                { name: "Bio Repeel Body", price: "£175.00", duration: "1 hr" },
                { name: "PRXT33 Peel", price: "£89.00", duration: "45 min" },
                { name: "Laser Skin Tightening - Medium Area", price: "£79.00", duration: "45 min" },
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
