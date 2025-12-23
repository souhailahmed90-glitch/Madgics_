import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <motion.div
                    className="about-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <span className="section-subtitle">Our Story</span>
                    <h2 className="section-title">Crafting Experiences That Defy Reality</h2>
                </motion.div>

                <div className="about-content-wrapper">
                    <motion.div
                        className="about-main"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className="about-intro">
                            <p className="about-lead">
                                At <span className="highlight">MADGICS</span>, we believe that every event should be a journey into the extraordinary. Founded by visionary artists and cutting-edge technologists, we've spent over a decade pushing the boundaries of what's possible in experiential design.
                            </p>
                        </div>

                        <div className="about-description">
                            <h3 className="about-subtitle">
                                <span className="gradient-line"></span>
                                Where Art Meets Technology
                            </h3>
                            <p>
                                We're not just event planners we're <strong>experience architects</strong>. Our team combines artistic vision with engineering precision to create moments that transcend the ordinary. From intimate weddings to massive festivals, we transform spaces into immersive worlds that captivate, inspire, and leave lasting impressions.
                            </p>
                            <p>
                                Our approach is simple: <strong>understand your vision</strong>, push creative boundaries, and execute with flawless precision. We've worked with Fortune 500 companies, celebrated artists, and couples who dream of the perfect day, always delivering experiences that exceed expectations.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="about-logo"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <img src="/images/logo.jpeg" alt="MADGICS Logo" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
