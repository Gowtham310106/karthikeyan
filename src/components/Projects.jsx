import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'A full-stack e-commerce application built with Java Spring Boot and React. Features include user authentication, product management, and payment integration.',
            tags: ['Java', 'Spring Boot', 'React', 'MySQL'],
            image: 'https://via.placeholder.com/400x250/151030/915eff?text=E-Commerce', // Placeholder
            source: '#',
            visit: '#',
        },
        {
            id: 2,
            title: 'Task Management System',
            description: 'A productivity tool to manage tasks and projects. Implemented with Python Django and React. Includes real-time updates and team collaboration features.',
            tags: ['Python', 'Django', 'React', 'PostgreSQL'],
            image: 'https://via.placeholder.com/400x250/151030/915eff?text=Task+Manager', // Placeholder
            source: '#',
            visit: '#',
        },
        {
            id: 3,
            title: 'Portfolio Website',
            description: 'A responsive portfolio website featuring advanced animations and dark mode. Built with React and Framer Motion to showcase skills and projects.',
            tags: ['React', 'Framer Motion', 'CSS', 'Vite'],
            image: 'https://via.placeholder.com/400x250/151030/915eff?text=Portfolio', // Placeholder
            source: '#',
            visit: '#',
        },
    ];

    return (
        <div
            name="projects"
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
                    <p className="section-subtitle">My Work</p>
                    <h2 className="section-title">Projects.</h2>
                </motion.div>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '30px',
                    marginTop: '50px',
                    justifyContent: 'center'
                }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            style={{
                                background: 'var(--bg-tertiary)',
                                borderRadius: '20px',
                                width: '360px',
                                overflow: 'hidden',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                            }}
                        >
                            <div style={{ position: 'relative', height: '230px' }}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    display: 'flex',
                                    gap: '10px'
                                }}>
                                    <div
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: 'var(--bg-primary)',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => window.open(project.source, '_blank')}
                                    >
                                        <FaGithub size={20} color="var(--text-primary)" />
                                    </div>
                                    <div
                                        style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '50%',
                                            background: 'var(--bg-primary)',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => window.open(project.visit, '_blank')}
                                    >
                                        <FaExternalLinkAlt size={18} color="var(--text-primary)" />
                                    </div>
                                </div>
                            </div>

                            <div style={{ padding: '20px' }}>
                                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)' }}>{project.title}</h3>
                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: '20px' }}>{project.description}</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '15px' }}>
                                    {project.tags.map((tag) => (
                                        <span key={tag} style={{ fontSize: '14px', color: 'var(--accent)' }}>#{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
