import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

import laserHairHero from '../assets/laser-hair-removal-hero.jpg';
import laserHairContent from '../assets/laser-hair-removal-content.jpg';
import electrolysisHero from '../assets/electrolysis-hero.jpg';
import electrolysisContent from '../assets/electrolysis-content.jpg';
import skinTagHero from '../assets/skin-tag-dpn-hero.jpg';
import skinTagContent from '../assets/skin-tag-dpn-content.jpg';
import pigmentationHero from '../assets/pigmentation-scar-hero.jpg';
import pigmentationContent from '../assets/pigmentation-scar-content.jpg';
import skinTighteningHero from '../assets/skin-tightening-hero.jpg';
import skinTighteningContent from '../assets/skin-tightening-content.jpg';
import backRejuvenationHero from '../assets/back-rejuvenation-hero.jpg';
import backRejuvenationContent from '../assets/back-rejuvenation-content.jpg';

const treatmentsData = {
    'hair-removal': {
        title: 'Hair Removal',
        category: 'Hair Removal',
        heroImage: laserHairHero,
        contentImage: laserHairContent,
        intro: 'Advanced laser technology for safe, effective, and long-lasting hair reduction on all skin types.',
        description: [
            'Say goodbye to the hassle of constant shaving, painful waxing, and frustrating ingrown hairs. Our medical-grade Laser Hair Removal provides a permanent solution to unwanted hair, delivering smooth, flawless skin.',
            <>Using the latest <strong>Candela ND YAG</strong> Technology, industry-leading laser technology, we can safely and effectively target hair follicles at their root. The laser energy is absorbed by the pigment in the hair, destroying the follicle and preventing future growth without damaging the surrounding skin.</>,
            'Our advanced cooling systems ensure maximum comfort during the procedure. Whether you want to treat small areas like the upper lip or larger areas like the legs or back, our treatments are tailored to your specific skin type and hair color for optimal results.'
        ],
        benefits: [
            'Long-lasting to permanent reduction in hair growth',
            'Eliminates the risk of ingrown hairs and razor bumps',
            'Safe and effective for a wide range of skin types',
            'Saves time and money compared to lifetime waxing and shaving'
        ],
        consultationService: 'HAIR REMOVAL'
    },
    'electrolysis': {
        title: 'Electrolysis',
        category: 'Permanent Hair Removal',
        heroImage: electrolysisHero,
        contentImage: electrolysisContent,
        intro: 'The only FDA-approved method for permanent hair removal, suitable for all hair colors and types.',
        description: [
            'Electrolysis remains the gold standard and the only method recognized by the FDA and the American Medical Association as permanent hair removal. It is incredibly versatile and effective for everyone, regardless of skin tone or hair color.',
            'Unlike laser treatments which target pigment, electrolysis works by inserting a microscopic probe into the natural opening of the hair follicle. A tiny amount of electrical energy is then applied to destroy the hair growth center. The hair is then gently removed.',
            'This meticulous process is ideal for small, localized areas like the face, eyebrows, or for treating light blonde, grey, or red hairs that lasers cannot effectively target. It is a precise, permanent solution to stubborn, unwanted hair.'
        ],
        benefits: [
            'The only FDA-approved method for truly permanent hair removal',
            'Effective on all hair colors, including blonde, grey, and red',
            'Safe for all skin types and complexions',
            'Perfect for precise shaping and small, stubborn areas'
        ],
        consultationService: 'ELECTROLYSIS'
    },
    'skin-tag-dpn-removal': {
        title: 'Skin Tag and DPN Removal',
        category: 'Blemish Removal',
        heroImage: skinTagHero,
        contentImage: skinTagContent,
        intro: 'Safe and precise removal of skin tags, DPN, and minor skin blemishes for a smooth complexion.',
        description: [
            'Skin tags, Dermatosis Papulosa Nigra (DPN), and other benign skin lesions are incredibly common but can often be a source of physical discomfort or cosmetic concern. Our clinic offers safe, quick, and highly effective removal procedures.',
            'Depending on the size, type, and location of the blemish, we utilize advanced techniques such as advanced electrolysis, cryotherapy, or surgical excision. These methods are designed to precisely target the lesion while preserving the surrounding healthy tissue.',
            'The treatments are fast, performed in a sterile clinical environment, and typically involve minimal downtime. We prioritize minimizing the risk of scarring, leaving you with a smoother, clearer skin surface.'
        ],
        benefits: [
            'Quick, safe, and effective removal of benign skin lesions',
            'Improves the aesthetic appearance and smoothness of the skin',
            'Eliminates irritation caused by clothing or jewelry rubbing',
            'Performed in a sterile, clinical setting by trained professionals'
        ],
        consultationService: 'SKIN TAG AND DPN REMOVAL'
    },
    'pigmentation-and-scarring': {
        title: 'Pigmentation and Scarring',
        category: 'Skin Tone Correction',
        heroImage: pigmentationHero,
        contentImage: pigmentationContent,
        intro: 'Targeted treatments to fade dark spots, even out skin tone, and reduce the appearance of scarring.',
        description: [
            'Uneven skin tone, sun damage, post-inflammatory hyperpigmentation, and stubborn scars can significantly impact your complexion\'s clarity. Our targeted treatments are designed to break down excess pigment and stimulate tissue regeneration.',
            'We utilize a tailored combination of advanced chemical peels, precision laser therapies, and medical-grade micro-needling. These modalities work synergistically to exfoliate the damaged top layers of skin, suppress melanin production, and encourage the growth of fresh, healthy collagen.',
            'Whether you are dealing with acne scars, age spots, or melasma, our bespoke approach aims to restore a uniform, radiant complexion and smooth out textural irregularities.'
        ],
        benefits: [
            'Significantly fades dark spots, age spots, and sun damage',
            'Reduces the depth and visibility of acne and surgical scars',
            'Promotes a more even, uniform, and radiant skin tone',
            'Stimulates cellular turnover for overall skin rejuvenation'
        ],
        consultationService: 'PIGMENTATION AND SCARRING'
    },
    'skin-tightening': {
        title: 'Skin Tightening',
        category: 'Anti-Aging',
        heroImage: skinTighteningHero,
        contentImage: skinTighteningContent,
        intro: 'Non-invasive treatments to stimulate collagen, firm sagging skin, and restore youthful contours.',
        description: [
            'As the skin ages, the depletion of collagen and elastin fibers leads to laxity, fine lines, and a loss of facial definition. Our advanced skin tightening treatments offer a non-surgical solution to lift and firm the skin.',
            'By utilizing targeted radiofrequency (RF) or ultrasound energy, we deliver controlled heat deep into the dermal layers. This thermal energy causes immediate collagen contraction for an instant firming effect, while simultaneously triggering the body\'s natural healing response to produce new, healthy collagen over time.',
            'The result is a gradual, natural-looking lift that improves skin elasticity, refines the jawline, and smooths wrinkles without the downtime associated with surgical procedures.'
        ],
        benefits: [
            'Non-surgically lifts and firms sagging skin on the face and neck',
            'Stimulates long-term production of collagen and elastin',
            'Improves facial contours and defines the jawline',
            'Minimal to no downtime compared to surgical alternatives'
        ],
        consultationService: 'SKIN TIGHTENING'
    },
    'back-rejuvenation': {
        title: 'Back Rejuvenation',
        category: 'Body Care',
        heroImage: backRejuvenationHero,
        contentImage: backRejuvenationContent,
        intro: 'Comprehensive care for the back, addressing blemishes, congestion, and uneven texture for clear, glowing skin.',
        description: [
            'The back is an often-neglected area that can suffer from congestion, breakouts ("bacne"), dry skin, and uneven texture. Our Back Rejuvenation treatment, often referred to as a "bacial," provides the intensive care this hard-to-reach area needs.',
            'This comprehensive treatment includes double cleansing, exfoliation (such as microdermabrasion or a specialized peel) to remove dead skin cells, and gentle extractions to clear clogged pores. We follow this with a purifying mask and targeted serums to soothe inflammation and hydrate the skin.',
            'Whether you are preparing for a special event, dealing with active breakouts, or simply want to improve the overall health and appearance of the skin on your back, this treatment leaves you feeling refreshed, confident, and glowing.'
        ],
        benefits: [
            'Deeply cleanses and unclogs pores to treat and prevent "bacne"',
            'Exfoliates dead skin cells for a smoother, softer texture',
            'Fades post-inflammatory hyperpigmentation and body scars',
            'Hydrates and nourishes the skin for a healthy glow'
        ],
        consultationService: 'BACK REJUVENATION'
    },
    'signature-mixology-facial': {
        title: 'Signature Mixology Facial',
        category: 'Skin Treatments',
        heroImage: skinTighteningHero,
        contentImage: skinTighteningContent,
        intro: 'Discover the art of beautifully balanced skin with our Signature Mixology Facial – a luxurious treatment designed to restore radiance, refine texture and leave you feeling completely rejuvenated.',
        description: [
            'Your experience begins with professional microdermabrasion, gently exfoliating the skin to remove dead skin cells, smooth uneven texture and reveal a brighter, healthier-looking complexion.',
            'This is followed by a thorough deep cleanse to lift away impurities and leave the skin feeling fresh, purified and perfectly prepared.',
            'To complete your treatment, indulge in a deeply relaxing neck, head and shoulder massage. Designed to ease tension, improve circulation and encourage total relaxation, this luxurious touch transforms your facial into a truly restorative experience.',
            'Every Signature Mixology Facial is tailored to your skin\'s individual needs, offering the perfect balance of results and relaxation.',
            'Whether you\'re maintaining healthy skin or preparing for a special occasion, this signature treatment delivers a polished, radiant complexion with the personalised care that defines SKYN.CLIN.'
        ],
        benefits: [
            'Gently exfoliates to reveal smoother, softer skin',
            'Brightens dull, tired-looking complexions',
            'Improves the appearance of uneven skin texture',
            'Helps minimise the appearance of superficial pigmentation and fine lines',
            'Deeply cleanses and purifies the skin',
            'Encourages healthy skin renewal',
            'Promotes a radiant, natural glow',
            'Relieves tension and stress through a soothing massage',
            'Leaves the skin feeling refreshed, revitalised and beautifully luminous'
        ],
        consultationService: 'SIGNATURE MIXOLOGY FACIAL'
    }
};

const TreatmentDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const treatment = treatmentsData[id];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!treatment) {
        return (
            <div className="section-padding text-center" style={{ paddingTop: '150px', minHeight: '60vh' }}>
                <h2>Treatment not found</h2>
                <Link to="/" className="btn btn-primary mt-4">Return Home</Link>
            </div>
        );
    }

    const handleBookConsultation = () => {
        navigate('/consultation', { state: { serviceCategory: treatment.consultationService } });
    };

    return (
        <div className="treatment-detail-page">
            {/* Hero Section */}
            <section
                className="treatment-hero"
                style={{
                    paddingTop: '120px',
                    minHeight: '400px',
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                    background: `url(${treatment.heroImage}) center/cover no-repeat`
                }}
            >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)' }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', color: 'white' }}>
                    <p style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: '500' }}>{treatment.category}</p>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'white', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>{treatment.title}</h1>
                    <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto', opacity: 0.9 }}>{treatment.intro}</p>
                </div>
            </section>

            {/* Content Section */}
            <section className="section-padding">
                <div className="container">
                    <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>About the <span style={{ color: 'var(--color-accent)' }}>Treatment</span></h2>
                            {treatment.description.map((paragraph, idx) => (
                                <p key={idx} style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)', fontSize: '1.05rem', lineHeight: '1.8' }}>
                                    {paragraph}
                                </p>
                            ))}

                            <h3 style={{ fontSize: '1.5rem', marginTop: '3rem', marginBottom: '1.5rem' }}>Key Benefits</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {treatment.benefits.map((benefit, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem', color: 'var(--color-text)' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '4px' }}>
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                        <span style={{ fontSize: '1.05rem' }}>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div style={{ position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '-20px', right: '-20px', bottom: '20px', left: '20px', border: '2px solid var(--color-primary-dark)', zIndex: 0, borderRadius: '10px' }}></div>
                            <img src={treatment.contentImage} alt={treatment.title} style={{ width: '100%', borderRadius: '10px', position: 'relative', zIndex: 1, boxShadow: 'var(--shadow-lg)' }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding text-center" style={{ backgroundColor: 'var(--color-primary)' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready to transform your skin?</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)', maxWidth: '600px', margin: '0 auto 3rem' }}>
                        Schedule your complimentary consultation today and let our experts create a bespoke treatment plan just for you.
                    </p>
                    <button onClick={handleBookConsultation} className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1rem' }}>
                        Book Consultation for {treatment.title}
                    </button>
                </div>
            </section>
        </div>
    );
};

export default TreatmentDetailPage;
