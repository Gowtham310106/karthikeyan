import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const Education = () => {
    const education = [
        {
            id: 1,
            institution: 'Velammal Institute of Technology',
            degree: 'Bachelor of Engineering',
            score: 'CGPA: 8.6',
            year: '2020 - 2024', // Assuming year, can be adjusted
        },
        {
            id: 2,
            institution: 'Sarasvathi Matric hr sec school',
            degree: 'Higher Secondary',
            score: '82%',
            year: '2018 - 2020', // Assuming year
        },
    ];

    return (
        <div
            name="education"
            style={{
                width: '100%',
                padding: '100px 0',
                background: 'var(--bg-secondary)',
                color: 'var(--text-primary)'
            }}
        >
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <p className="section-subtitle">My Journey</p>
                    <h2 className="section-title">Education.</h2>
                </motion.div>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '30px',
                    marginTop: '50px',
                    position: 'relative'
                }}>
                    {/* Vertical Line */}
                    <div style={{
                        position: 'absolute',
                        left: '20px',
                        top: '0',
                        bottom: '0',
                        width: '4px',
                        background: 'var(--accent)',
                        borderRadius: '2px'
                    }}></div>

                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '20px',
                                position: 'relative'
                            }}
                        >
                            <div style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '50%',
                                background: 'var(--bg-tertiary)',
                                border: '4px solid var(--accent)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                zIndex: 1
                            }}>
                                <FaGraduationCap size={20} color="var(--text-primary)" />
                            </div>

                            <div style={{
                                background: 'var(--bg-tertiary)',
                                padding: '20px',
                                borderRadius: '10px',
                                flex: 1,
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                            }}>
                                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)' }}>{edu.institution}</h3>
                                <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginTop: '5px' }}>{edu.degree}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', alignItems: 'center' }}>
                                    <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>{edu.score}</span>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{edu.year}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Education;
