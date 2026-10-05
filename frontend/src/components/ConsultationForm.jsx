import React, { useState } from 'react';
import { sendAdminNotification, sendCustomerConfirmation } from '../../lib/email.js';

/**
 * ConsultationForm Component
 * A professional lead capture form for aesthetics treatments.
 * Emails are sent client-side via EmailJS — no backend email dependency.
 */
const ConsultationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        treatment: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'loading', message: 'Sending your request to our experts...' });

        try {
            // 1️⃣ Save lead to MongoDB via serverless API
            const response = await fetch('/api/consultation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `Server error: ${response.status}`);
            }

            // 2️⃣ Send emails directly from browser via EmailJS (fire-and-forget)
            const lead = {
                ...formData,
                _id: data.data?.id || '',
                createdAt: new Date().toISOString(),
                status: 'new',
            };

            sendAdminNotification(lead).catch((err) =>
                console.error('[ConsultationForm] Admin email failed:', err.message)
            );

            sendCustomerConfirmation(lead).catch((err) =>
                console.error('[ConsultationForm] Customer confirmation failed:', err.message)
            );

            setStatus({ type: 'success', message: 'Thank you! Your journey to radiance begins now.' });
            setFormData({ name: '', email: '', phone: '', treatment: '', message: '' });
        } catch (error) {
            console.error('[ConsultationForm] Submission error:', error.message);
            setStatus({ type: 'error', message: `Error: ${error.message}. Please try again or call us.` });
        }
    };


    return (
        <section className="consultation-form-section glass-card">
            <div className="form-header centered">
                <span className="text-gold uppercase tracking-widest">Inquiry</span>
                <h3 className="luxe-heading-small">Personal Consultation</h3>
                <p className="form-subtitle">Begin your transformation with our clinical experts.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="luxe-form">
                <div className="form-group-luxe">
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Full Name" 
                        className="luxe-input"
                        value={formData.name}
                        onChange={handleChange}
                        required 
                    />
                </div>
                <div className="form-row-luxe">
                    <div className="form-group-luxe">
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Email" 
                            className="luxe-input"
                            value={formData.email}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                    <div className="form-group-luxe">
                        <input 
                            type="tel" 
                            name="phone" 
                            placeholder="Phone Number" 
                            className="luxe-input"
                            value={formData.phone}
                            onChange={handleChange}
                            required 
                        />
                    </div>
                </div>
                <div className="form-group-luxe">
                    <select 
                        name="treatment" 
                        className="luxe-input luxe-select"
                        value={formData.treatment}
                        onChange={handleChange}
                        required
                    >
                        <option value="" disabled>Treatment Interest</option>
                        <option value="Dermal Fillers">Dermal Fillers</option>
                        <option value="Anti-Wrinkle">Anti-Wrinkle Injections</option>
                        <option value="Skin Rejuvenation">Skin Rejuvenation</option>
                        <option value="Laser Therapy">Laser Therapy</option>
                        <option value="Other">General Inquiry</option>
                    </select>
                </div>
                <div className="form-group-luxe">
                    <textarea 
                        name="message" 
                        placeholder="Special Requests or Questions" 
                        className="luxe-input luxe-textarea"
                        rows="3"
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                </div>
                
                {status.message && (
                    <div className={`status-pill ${status.type}`}>
                        {status.message}
                    </div>
                )}

                <button type="submit" className="btn-primary full-width-btn" disabled={status.type === 'loading'}>
                    {status.type === 'loading' ? 'SUBMITTING...' : 'REQUEST CONSULTATION'}
                </button>
            </form>

            <style>{`
                .glass-card {
                    background: rgba(255, 255, 255, 0.7);
                    backdrop-filter: blur(20px);
                    padding: 4rem;
                    max-width: 800px;
                    margin: 0 auto;
                    border: 1px solid rgba(212, 175, 55, 0.1);
                    box-shadow: var(--shadow-luxe);
                }
                .luxe-heading-small {
                    font-size: 2.5rem;
                    margin: 1rem 0;
                    font-family: var(--font-heading);
                }
                .form-subtitle {
                    color: var(--color-text-muted);
                    font-size: 0.9rem;
                    margin-bottom: 3rem;
                }
                .luxe-form {
                    display: flex;
                    flex-direction: column;
                    gap: 2.5rem;
                }
                .form-row-luxe {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 2.5rem;
                }
                .luxe-input {
                    width: 100%;
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(15, 17, 19, 0.1);
                    padding: 1rem 0;
                    font-size: 0.9rem;
                    letter-spacing: 1px;
                    color: var(--color-dark);
                    transition: var(--transition-luxe);
                    border-radius: 0;
                }
                .luxe-input:focus {
                    outline: none;
                    border-bottom-color: var(--color-primary);
                }
                .luxe-select {
                    appearance: none;
                    cursor: pointer;
                }
                .luxe-textarea {
                    resize: none;
                }
                .status-pill {
                    padding: 1rem;
                    font-size: 0.8rem;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    text-align: center;
                    font-weight: 600;
                }
                .status-pill.success { color: #2e7d32; border: 1px solid #2e7d32; }
                .status-pill.error { color: #d32f2f; border: 1px solid #d32f2f; }
                .status-pill.loading { color: var(--color-primary); }
                
                .full-width-btn {
                    width: 100%;
                    padding: 1.5rem !important;
                }

                @media (max-width: 768px) {
                    .glass-card { padding: 2rem; }
                    .form-row-luxe { grid-template-columns: 1fr; gap: 2.5rem; }
                    .luxe-heading-small { font-size: 2rem; }
                }
            `}</style>
        </section>
    );
};

export default ConsultationForm;
