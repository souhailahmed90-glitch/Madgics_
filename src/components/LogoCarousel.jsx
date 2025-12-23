import React from 'react';
import { motion } from 'framer-motion';
import './LogoCarousel.css';

const logos = [
    { name: 'Tosoh', src: '/images/tosohlogo.jpeg' },
    { name: 'Tango', src: '/images/tangologo.jpeg' },
    { name: 'SS', src: '/images/sslogo.jpeg' },
    { name: 'Sou', src: '/images/soulogo.jpeg' },
    { name: 'PN', src: '/images/pnlogo.jpeg' },
    { name: 'M', src: '/images/mlogo.jpeg' },
    { name: 'MLC', src: '/images/mlclogo.jpeg' },
    { name: 'JRS', src: '/images/jrs.jpeg' },
    { name: 'Milos', src: '/images/miloslogo.jpeg' },
    { name: 'B', src: '/images/blogo.jpeg' },
    { name: 'Kia', src: '/images/kialogo.jpeg' },
    { name: 'Kasbah', src: '/images/kasbahlogo.jpeg' },
];

const LogoCarousel = () => {
    // Duplicate logos for seamless infinite loop
    const duplicatedLogos = [...logos, ...logos];

    return (
        <section className="logo-carousel-section">
            <div className="container">
                <motion.div
                    className="carousel-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <span className="section-subtitle">Trusted By</span>
                    <h2 className="section-title">Our Partners</h2>
                </motion.div>

                <div className="carousel-wrapper">
                    <div className="carousel-track">
                        {duplicatedLogos.map((logo, index) => (
                            <div key={index} className="carousel-item">
                                <img 
                                    src={logo.src} 
                                    alt={logo.name} 
                                    className="logo-image"
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LogoCarousel;

