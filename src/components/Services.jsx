import React from 'react';
import { Sparkles, Globe, Music } from 'lucide-react';
import { motion } from 'framer-motion';
import './Services.css';

const services = [
    {
        icon: <Sparkles size={28} />,
        title: 'Immersive Weddings',
        description: 'Turn your special day into a cinematic fairytale. From holographic altars to projection mapped reception halls, we create moments that defy reality.',
    },
    {
        icon: <Globe size={28} />,
        title: 'Corporate Experiences',
        description: 'Launch products and brands with earth-shattering impact. We design intelligent lighting and visual environments that captivate audiences and amplify your message.',
    },
    {
        icon: <Music size={28} />,
        title: 'Festivals & Shows',
        description: 'Scale up the spectacle. We engineer massive stage designs, laser shows, and real-time visual effects for the world\'s biggest music festivals.',
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Services = () => {
    return (
        <section id="services" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="section-subtitle">What We Create</span>
                    <h2 className="section-title">Reality, Reimagined</h2>
                    <p className="section-desc">We blend art, technology, and emotion to craft experiences that linger in memory long after the lights fade.</p>
                </div>

                <motion.div
                    className="services-grid"
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {services.map((service, index) => (
                        <motion.div key={index} className="service-card" variants={item}>
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-desc">{service.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Services;
