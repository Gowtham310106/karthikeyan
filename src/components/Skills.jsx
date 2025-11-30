import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaReact, FaDatabase, FaHtml5, FaCss3Alt, FaJs } from 'react-icons/fa';

const Skills = () => {
    const skills = [
        { id: 1, name: 'Java', icon: <FaJava size={50} color="#5382a1" /> },
        { id: 2, name: 'Python', icon: <FaPython size={50} color="#3776ab" /> },
        { id: 3, name: 'React', icon: <FaReact size={50} color="#61dbfb" /> },
        { id: 4, name: 'SQL', icon: <FaDatabase size={50} color="#f29111" /> },
        { id: 5, name: 'HTML', icon: <FaHtml5 size={50} color="#e34c26" /> },
        { id: 6, name: 'CSS', icon: <FaCss3Alt size={50} color="#264de4" /> },
        { id: 7, name: 'JavaScript', icon: <FaJs size={50} color="#f0db4f" /> },
    ];

    return (
        <div
            name="skills"
            style={{
                width: '100%',
                padding: '100px 0',
                background: 'var(--bg-primary)',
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
                    <p className="section-subtitle">What I know</p>
                    <h2 className="section-title">Skills.</h2>
                </motion.div>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '30px',
                    marginTop: '50px',
                    justifyContent: 'center'
                }}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.1 }}
                            style={{
                                width: '150px',
                                height: '150px',
                                background: 'var(--bg-tertiary)',
                                borderRadius: '20px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ marginBottom: '15px' }}>{skill.icon}</div>
                            <p style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-secondary)' }}>{skill.name}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
