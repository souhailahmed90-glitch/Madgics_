import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="section contact-section">
            <div className="container contact-container">
                <div className="contact-info">
                    <span className="section-subtitle">Start the Conversation</span>
                    <h2 className="section-title">Let's Build the Impossible</h2>
                    <p className="section-desc" style={{ marginLeft: 0 }}>
                        Whether it's a dream wedding, a brand activation, or a stadium tour, we are ready to bring your vision to light.
                    </p>
                    <div className="contact-details">
                        <div className="contact-location">
                            <h3 className="location-title">Morocco</h3>
                            <div className="contact-item">
                                <div className="contact-line">
                                    <MapPin size={20} />
                                    <p>1-5 Rue Bab Elqdim, Casablanca, Morocco, 20000</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-line">
                                    <Phone size={20} />
                                    <p>+212-660-17-72-54</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-line">
                                    <Mail size={20} />
                                    <p>Contact@madgics.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-location">
                            <h3 className="location-title">Los Angeles</h3>
                            <div className="contact-item">
                                <div className="contact-line">
                                    <MapPin size={20} />
                                    <p>821 South Wooster St, Los Angeles, CA, 90035</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-line">
                                    <Phone size={20} />
                                    <p>+1 310-622-2739</p>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-line">
                                    <Mail size={20} />
                                    <p>Contact@madgics.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="social-links">
                        <a 
                            href="https://web.facebook.com/madgicsagency?_rdc=1&_rdr#" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="social-link" 
                            aria-label="Visit our Facebook page"
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2C6.477 2 2 6.477 2 12c0 5.013 3.693 9.153 8.505 9.876v-6.988H8.037V12h2.468V9.795c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.888h-2.33v6.988C18.307 21.153 22 17.013 22 12c0-5.523-4.477-10-10-10z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://www.instagram.com/madgics_agency/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="social-link" 
                            aria-label="Visit our Instagram page"
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://www.linkedin.com/company/madgics" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="social-link" 
                            aria-label="Visit our LinkedIn page"
                        >
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                        </a>
                        <a 
                            href="https://vimeo.com/showcase/10768017" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="social-link social-link-vimeo" 
                            aria-label="Visit our Vimeo showcase"
                        >
                            <img src="/images/vimeo.webp" alt="Vimeo" width="40" height="40" />
                        </a>
                    </div>
                </div>

                <form className="contact-form">
                    <div className="form-group">
                        <input type="text" placeholder="Name" className="form-input" />
                    </div>
                    <div className="form-group">
                        <input type="email" placeholder="Email" className="form-input" />
                    </div>
                    <div className="form-group">
                        <select className="form-input">
                            <option>Project Type</option>
                            <option>projection mapping.3d</option>
                            <option>projection mapping.lighting</option>
                            <option>lighting.projection mapping</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <textarea placeholder="Tell us about your vision..." className="form-input" rows="4"></textarea>
                    </div>
                    <button type="submit" className="btn-submit">
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
