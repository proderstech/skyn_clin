import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { sendAdminNotification, sendCustomerConfirmation } from '../../lib/email.js';

const ConsultationPage = () => {
    const location = useLocation();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        service: '',
        preferredDate: '',
        preferredTime: '',
        message: ''
    });

    useEffect(() => {
        if (location.state && location.state.serviceCategory) {
            const cat = location.state.serviceCategory.toUpperCase();
            let selectedService = '';
            if (cat.includes('HAIR REMOVAL')) {
                selectedService = 'HAIR REMOVAL';
            } else if (cat.includes('ELECTROLYSIS')) {
                selectedService = 'ELECTROLYSIS';
            } else if (cat.includes('SKIN TAG')) {
                selectedService = 'SKIN TAG AND DPN REMOVAL';
            } else if (cat.includes('PIGMENTATION')) {
                selectedService = 'PIGMENTATION AND SCARRING';
            } else if (cat.includes('TIGHTENING')) {
                selectedService = 'SKIN TIGHTENING';
            } else if (cat.includes('BACK REJUVENATION')) {
                selectedService = 'BACK REJUVENATION';
            } else if (cat.includes('MIXOLOGY') || cat.includes('FACIAL')) {
                selectedService = 'SIGNATURE MIXOLOGY FACIAL';
            } else {
                selectedService = cat;
            }
            setFormData(prev => ({ ...prev, service: selectedService }));
        }
    }, [location]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError(''); // clear error on edit
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // Build the lead object — sent directly via EmailJS, no backend needed
            const lead = {
                name: formData.fullName,
                email: formData.email,
                phone: formData.phone,
                treatment: formData.service || 'Not Specified',
                message: [
                    formData.message,
                    formData.preferredDate ? `Preferred Date: ${formData.preferredDate}` : '',
                    formData.preferredTime ? `Preferred Time: ${formData.preferredTime}` : ''
                ].filter(Boolean).join(' | '),
                _id: `SKN-${Date.now()}`,     // client-side reference ID
                createdAt: new Date().toISOString(),
                status: 'new',
            };

            // Send both emails directly from the browser via EmailJS
            await Promise.all([
                sendAdminNotification(lead),
                sendCustomerConfirmation(lead),
            ]);

            setIsSubmitted(true);
        } catch (err) {
            // EmailJS errors are {status, text} objects — not standard Error objects
            const errMsg = err?.text || err?.message || (typeof err === 'string' ? err : JSON.stringify(err));
            console.error('[ConsultationPage] Submission error:', errMsg, err);
            setError(`Submission failed: ${errMsg}. Please try again or call us directly.`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="consultation-page" style={{ paddingTop: '80px', minHeight: '100vh', backgroundColor: 'var(--color-background)' }}>
            <section className="section-padding">
                <div className="container" style={{ maxWidth: '800px' }}>
                    
                    {!isSubmitted ? (
                        <div className="glass-card" style={{ padding: '3rem' }}>
                            <div className="text-center mb-5">
                                <h1 className="mb-2">Book Your Free Consultation</h1>
                                <p style={{ color: 'var(--color-text-light)' }}>Take the first step towards your aesthetic goals. Fill out the form below and our team will contact you to confirm your appointment.</p>
                            </div>

                            {/* Error banner */}
                            {error && (
                                <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                                    ⚠️ {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="grid-2">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="fullName">Full Name *</label>
                                        <input type="text" id="fullName" name="fullName" className="form-control" value={formData.fullName} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="phone">Phone Number *</label>
                                        <input type="tel" id="phone" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="grid-2">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="email">Email Address *</label>
                                        <input type="email" id="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="service">Service Interested In</label>
                                        <select id="service" name="service" className="form-control" value={formData.service} onChange={handleChange}>
                                            <option value="">Select a service...</option>
                                            <option value="HAIR REMOVAL">Hair Removal</option>
                                            <option value="ELECTROLYSIS">Electrolysis</option>
                                            <option value="SKIN TAG AND DPN REMOVAL">Skin Tag and DPN Removal</option>
                                            <option value="PIGMENTATION AND SCARRING">Pigmentation and Scarring</option>
                                            <option value="SKIN TIGHTENING">Skin Tightening</option>
                                            <option value="BACK REJUVENATION">Back Rejuvenation</option>
                                            <option value="SIGNATURE MIXOLOGY FACIAL">Signature Mixology Facial</option>
                                            <option value="Consultation">Consultation</option>
                                            <option value="Other">Other</option>
                                            <option value="Not Sure Yet">Not Sure Yet</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid-2">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="preferredDate">Preferred Date</label>
                                        <input type="date" id="preferredDate" name="preferredDate" className="form-control" value={formData.preferredDate} onChange={handleChange} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="preferredTime">Preferred Time</label>
                                        <select id="preferredTime" name="preferredTime" className="form-control" value={formData.preferredTime} onChange={handleChange}>
                                            <option value="">Select a time...</option>
                                            <option value="morning">Morning (9am - 12pm)</option>
                                            <option value="afternoon">Afternoon (12pm - 4pm)</option>
                                            <option value="evening">Evening (4pm - 7pm)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label" htmlFor="message">Additional Message</label>
                                    <textarea id="message" name="message" className="form-control" placeholder="Tell us about your goals or any specific concerns..." value={formData.message} onChange={handleChange}></textarea>
                                </div>

                                <div className="text-center mt-4">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        style={{ width: '100%', maxWidth: '300px' }}
                                        disabled={isLoading}
                                    >
                                        {isLoading ? 'Sending...' : 'Book Free Consultation'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="glass-card text-center" style={{ padding: '5rem 2rem' }}>
                            <div style={{ fontSize: '4rem', color: 'var(--color-whatsapp)', marginBottom: '1rem' }}>✓</div>
                            <h2 className="mb-3">Request Received</h2>
                            <p className="mb-4" style={{ color: 'var(--color-text-light)', maxWidth: '500px', margin: '0 auto 2rem' }}>
                                Thank you for reaching out, {formData.fullName}. Your free consultation request has been submitted successfully. 
                                A member of our concierge team will contact you shortly to confirm your appointment details.
                            </p>
                            <button onClick={() => window.location.href='/'} className="btn btn-outline">Return to Home</button>
                        </div>
                    )}
                    
                </div>
            </section>
        </div>
    );
};

export default ConsultationPage;
