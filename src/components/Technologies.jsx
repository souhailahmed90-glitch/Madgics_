import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Technologies.css';

const techs = [
    {
        title: '4D Projection Mapping',
        desc: 'We map complex geometries with pixel-perfect precision, turning architectural landmarks into living, breathing canvases.'
    },
    {
        title: 'Holographic Stages',
        desc: 'Proprietary mesh and reflection technology allows us to beam speakers, artists, or products into thin air with lifelike presence.'
    },
    {
        title: 'Intelligent Lighting Networks',
        desc: 'Our DMX-controlled ecosystems synchronize thousands of fixtures to music and motion, creating a unified sensory field.'
    }
];

const Technologies = () => {
    const [active, setActive] = useState(0);

    return (
        <section id="technologies" className="section tech-section">
            <div className="tech-container">
                <motion.div
                    className="tech-content"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="section-subtitle">The Engine Room</span>
                    <h2 className="section-title">Beyond the Screen</h2>
                    <p className="section-desc" style={{ marginLeft: 0, marginBottom: '3rem' }}>
                        We don't use off-the-shelf solutions. We engineer custom visual stacks to solve impossible creative challenges.
                    </p>

                    <div className="tech-list">
                        {techs.map((tech, index) => (
                            <div
                                key={index}
                                className={`tech-item ${active === index ? 'active' : ''}`}
                                onMouseEnter={() => setActive(index)}
                            >
                                <h3>{tech.title}</h3>
                                <p>{tech.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    className="tech-image-wrapper"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <div className="tech-glow" />
                    <div className="tech-image" />
                </motion.div>
            </div>
        </section>
    );
};

export default Technologies;
