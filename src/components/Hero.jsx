import React, { useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const EASE_OUT_DURATION = 0.5; // 500ms ease-out period (middle of 300-600ms range)
        let rafId = null;

        const updatePlaybackRate = () => {
            if (!video.duration) {
                rafId = requestAnimationFrame(updatePlaybackRate);
                return;
            }

            const currentTime = video.currentTime;
            const duration = video.duration;
            const timeRemaining = duration - currentTime;

            // Apply ease-out deceleration in the last 500ms
            if (timeRemaining <= EASE_OUT_DURATION && timeRemaining > 0) {
                // Calculate progress through ease-out period (0 to 1)
                const progress = 1 - (timeRemaining / EASE_OUT_DURATION);
                
                // Smooth ease-out cubic function: 1 - (1-t)^3
                const easeOut = 1 - Math.pow(1 - progress, 3);
                
                // Playback rate smoothly transitions from 1.0 to 0.4
                // This creates a natural deceleration effect
                const playbackRate = 1.0 - (easeOut * 0.6);
                video.playbackRate = Math.max(0.4, Math.min(1.0, playbackRate));
            } else {
                // Smoothly return to normal speed when not in ease-out zone
                if (video.playbackRate < 1.0) {
                    video.playbackRate = Math.min(1.0, video.playbackRate + 0.02);
                } else {
                    video.playbackRate = 1.0;
                }
            }

            rafId = requestAnimationFrame(updatePlaybackRate);
        };

        const handleLoadedMetadata = () => {
            video.playbackRate = 1.0;
            rafId = requestAnimationFrame(updatePlaybackRate);
        };

        const handleSeeking = () => {
            // Reset playback rate when video loops
            if (video.currentTime < 0.1) {
                video.playbackRate = 1.0;
            }
        };

        // Wait for video metadata to be loaded
        if (video.readyState >= 1) {
            handleLoadedMetadata();
        } else {
            video.addEventListener('loadedmetadata', handleLoadedMetadata);
        }

        video.addEventListener('seeking', handleSeeking);

        return () => {
            if (rafId) {
                cancelAnimationFrame(rafId);
            }
            video.removeEventListener('loadedmetadata', handleLoadedMetadata);
            video.removeEventListener('seeking', handleSeeking);
        };
    }, []);

    const handleContactClick = (e) => {
        e.preventDefault();
        if (location.pathname !== '/') {
            // Navigate to home with contact hash
            navigate('/#contact');
            // Wait for navigation, then scroll
            setTimeout(() => {
                const element = document.querySelector('#contact');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        } else {
            // Already on home page, scroll to contact section
            const element = document.querySelector('#contact');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <section id="hero" className="hero">
            <video
                ref={videoRef}
                className="hero-video"
                autoPlay
                loop
                muted
                playsInline
            >
                <source src="/images/backgroundhero.mp4" type="video/mp4" />
            </video>

            <div className="hero-content">
                <motion.span
                    className="hero-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    Experiential Event Agency
                </motion.span>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                >
                    <span className="text-gradient">We Don't Just Plan Events.</span>
                    <span>We Engineer Magic.</span>
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                >
                    Transforming weddings, corporate shows, and festivals into immersive masterpieces through projection mapping, holograms, and intelligent light.
                </motion.p>

                <motion.div
                    className="hero-cta"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.1 }}
                >
                    <button className="btn-primary" onClick={handleContactClick}>Book your experience</button>
                    <Link to="/portfolio" className="btn-glass">View Projects</Link>
                </motion.div>
            </div>


        </section>
    );
};

export default Hero;
