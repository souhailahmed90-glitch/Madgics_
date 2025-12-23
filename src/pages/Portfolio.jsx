import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import '../components/Showcase.css';

const projects = [
    {
        title: 'Some of Us',
        category: '3D . EVENT PLANNING . PROJECTION & LIGHTING',
        image: '/images/someofus.png',
        year: '2024'
    },
    {
        title: 'Kia',
        category: 'video.shooting',
        image: '/images/kia.png',
        year: '2023'
    },
    {
        title: 'Kasbah',
        category: 'projection mapping.3d',
        image: '/images/kasbah.png',
        year: '2024'
    },
    {
        title: 'Bvlgari',
        category: 'projection mapping.lighting',
        image: '/images/bvlgari.png',
        year: '2025'
    },
    {
        title: 'Mandarin',
        category: 'lighting.projection mapping',
        image: '/images/mandarin.jpeg',
        year: '2024'
    },
    {
        title: 'Lost Nomads',
        category: 'PROJECTION MAPPING . 3D',
        image: '/images/lostnomads.jpeg',
        year: '2024'
    }
];

const Portfolio = () => {
    useEffect(() => {
        // Scroll to top when component mounts
        // Use multiple methods to ensure it works
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        
        // Also try after a small delay to ensure DOM is ready
        const timer = setTimeout(() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        }, 0);
        
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="app">
            <Navbar />
            <section className="section portfolio-section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="section-subtitle">Our Work</span>
                        <h2 className="section-title">Made of Light</h2>
                        <p className="section-desc">
                            Explore our portfolio of immersive experiences that blend cutting edge technology with artistic vision.
                        </p>
                    </motion.div>

                    <div className="showcase-grid">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                className="project-card"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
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
            <footer style={{
                padding: '2rem 0',
                textAlign: 'center',
                color: 'var(--text-secondary)',
                background: 'var(--bg-primary)',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                fontSize: '0.9rem'
            }}>
                <p>&copy; {new Date().getFullYear()} MADGICS Agency. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Portfolio;

