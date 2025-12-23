import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const RefreshRedirect = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if this is a page refresh
    const navigationEntry = performance.getEntriesByType('navigation')[0];
    const isRefresh = navigationEntry?.type === 'reload' || 
                     (performance.navigation && performance.navigation.type === 1);
    
    // Function to scroll to hero section
    const scrollToHero = () => {
      const heroSection = document.querySelector('#hero');
      if (heroSection) {
        heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        // Fallback to top if hero section not found
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    
    // If it's a refresh, redirect to home and scroll to hero section
    if (isRefresh) {
      if (location.pathname !== '/') {
        navigate('/', { replace: true });
        // Wait for navigation, then scroll to hero section
        setTimeout(() => {
          scrollToHero();
        }, 300);
      } else {
        // Already on home page, just scroll to hero section
        setTimeout(() => {
          scrollToHero();
        }, 100);
      }
    }
  }, []); // Only run on mount

  return null;
};

export default RefreshRedirect;

