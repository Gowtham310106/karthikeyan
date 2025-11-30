import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const formRef = useRef();
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // REPLACE THESE WITH YOUR ACTUAL EMAILJS SERVICE ID, TEMPLATE ID, AND PUBLIC KEY
        emailjs.send(
            'service_id', // e.g., 'service_xyz'
            'template_id', // e.g., 'template_abc'
            {
                from_name: form.name,
                to_name: 'Karthikeyan',
                from_email: form.email,
                to_email: 'karthikeyan20092004@gmail.com',
                message: form.message,
            },
            'public_key' // e.g., 'user_123'
        )
            .then(() => {
                setLoading(false);
                alert('Thank you. I will get back to you as soon as possible.');
                setForm({
                    name: '',
                    email: '',
                    message: '',
                });
            }, (error) => {
                setLoading(false);
                console.log(error);
                alert('Something went wrong. Please try again.');
            });
    };

    return (
        <div
            name="contact"
            style={{
                width: '100%',
                padding: '100px 0',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                overflow: 'hidden'
            }}
        >
            <div className="container" style={{ display: 'flex', flexDirection: 'column-reverse', gap: '50px' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ flex: 0.75, background: 'var(--black-100)', padding: '30px', borderRadius: '20px' }}
                >
                    <p className="section-subtitle">Get in touch</p>
                    <h3 className="section-title" style={{ fontSize: '40px' }}>Contact.</h3>

                    <form
                        ref={formRef}
                        onSubmit={handleSubmit}
                        style={{ display: 'flex', flexDirection: 'column', gap: '25px', marginTop: '30px' }}
                    >
                        <label style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '10px' }}>Your Name</span>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="What's your name?"
                                style={{
                                    background: 'var(--bg-tertiary)',
                                    padding: '15px 20px',
                                    borderRadius: '10px',
                                    border: 'none',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontSize: '16px'
                                }}
                            />
                        </label>
                        <label style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '10px' }}>Your Email</span>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="What's your email?"
                                style={{
                                    background: 'var(--bg-tertiary)',
                                    padding: '15px 20px',
                                    borderRadius: '10px',
                                    border: 'none',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontSize: '16px'
                                }}
                            />
                        </label>
                        <label style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ color: 'var(--text-primary)', fontWeight: '500', marginBottom: '10px' }}>Your Message</span>
                            <textarea
                                rows="7"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="What do you want to say?"
                                style={{
                                    background: 'var(--bg-tertiary)',
                                    padding: '15px 20px',
                                    borderRadius: '10px',
                                    border: 'none',
                                    color: 'var(--text-primary)',
                                    outline: 'none',
                                    fontSize: '16px',
                                    resize: 'none'
                                }}
                            />
                        </label>

                        <button
                            type="submit"
                            style={{
                                background: 'var(--bg-tertiary)',
                                padding: '15px 40px',
                                borderRadius: '10px',
                                outline: 'none',
                                color: 'var(--text-primary)',
                                fontWeight: 'bold',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                width: 'fit-content'
                            }}
                        >
                            {loading ? 'Sending...' : 'Send'}
                        </button>
                    </form>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ flex: 0.25 }}
                >
                    {/* Optional: Add a 3D model or image here if desired */}
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
