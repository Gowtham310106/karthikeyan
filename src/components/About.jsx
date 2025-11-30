import React from 'react';
import { motion } from 'framer-motion';
import './About.css'; // We'll create this CSS file

const About = () => {
    return (
        <section
            name="about"
            className="about-section"
        >
            {/* Background Elements */}
            <div className="about-bg-element about-bg-1" />
            <div className="about-bg-element about-bg-2" />

            <div className="container">
                <div className="about-content">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true, margin: '-50px' }}
                    >
                        <p className="section-subtitle about-subtitle">
                            Introduction
                        </p>
                        <h2 className="section-title about-title">
                            Overview.
                        </h2>
                    </motion.div>

                    <div className="about-layout">
                        {/* Main Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true, margin: '-50px' }}
                            className="about-text"
                        >
                            <p className="about-paragraph">
                                I am a skilled <span className="accent-text">Java Full Stack Developer</span> with experience in building scalable web applications. 
                                I have a strong foundation in Java, Python, and SQL, and I'm proficient in modern frontend technologies like React, HTML, CSS, and JavaScript.
                            </p>
                            
                            <p className="about-paragraph">
                                I'm a quick learner and collaborate closely with clients to create efficient, scalable, and user-friendly solutions that solve real-world problems.
                            </p>

                            {/* Skills Tags */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                viewport={{ once: true }}
                                className="skills-container"
                            >
                                {['Java', 'React', 'Python', 'SQL', 'JavaScript', 'HTML/CSS'].map((skill) => (
                                    <span
                                        key={skill}
                                        className="skill-tag"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </motion.div>
                        </motion.div>

                        {/* Stats Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="stats-card"
                        >
                            <div className="stats-content">
                                <div className="stat-item">
                                    <div className="stat-number">2+</div>
                                    <div className="stat-label">Years Experience</div>
                                </div>
                                
                                <div className="stat-item">
                                    <div className="stat-number">10+</div>
                                    <div className="stat-label">Projects Completed</div>
                                </div>
                                
                                <div className="stat-item">
                                    <div className="stat-number">5+</div>
                                    <div className="stat-label">Technologies</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;