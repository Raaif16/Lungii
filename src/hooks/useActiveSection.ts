import { useState, useEffect } from 'react';

const SECTIONS = ['hero-section', 'products-section', 'email-form-section'];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState('hero-section');

  useEffect(() => {
    const observers = new Map();

    SECTIONS.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(element);
      observers.set(sectionId, observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return activeSection;
}
