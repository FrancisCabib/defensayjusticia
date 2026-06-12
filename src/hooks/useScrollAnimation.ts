import { useEffect } from 'react';

export function useScrollAnimation(threshold = 0.15) {
  useEffect(() => {
    // Create intersection observer for scroll reveal animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add visible class to trigger animation
            entry.target.classList.add('visible');
            // Stop observing once animated
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    // Observe all reveal elements
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [threshold]);
}
