import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './Showcase.css';

const projects = [
    {
        title: 'Neon Oasis',
        category: 'Festival',
        image: '/images/neon-oasis.png',
        year: '2024'
    },
    {
        title: 'Void Structure',
        category: 'Installation',
        image: '/images/void-structure.png',
        year: '2023'
    },
    {
        title: 'Ethereal Vows',
        category: 'Wedding',
        image: '/images/ethereal-vows.png',
        year: '2024'
    },
    {
        title: 'Quantum Leap',
        category: 'Corporate',
        image: '/images/quantum-leap.png',
        year: '2025'
    }
];

const Showcase = () => {
    return (
        <section id="showcase" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">Selected Works</span>
                    <h2 className="section-title">Made of Light</h2>
                </div>

                <div className="showcase-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className={`project-card ${index === 0 || index === 3 ? 'large' : ''}`}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <div
                                className="project-bg"
                                style={{
                                    backgroundImage: `url(${project.image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            />
                            <div className="project-overlay" />

                            <div className="project-info">
                                <span className="project-year">{project.year}</span>
                                <div className="project-header">
                                    <div>
                                        <span className="project-cat">{project.category}</span>
                                        <h3 className="project-title">{project.title}</h3>
                                    </div>
                                    <button className="project-btn">
                                        <ArrowUpRight size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Showcase;
