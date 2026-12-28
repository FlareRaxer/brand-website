"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import './navbar.css';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 16);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setMenuOpen(false);
  };

  const currentLang = i18n.language?.startsWith('da') ? 'da' : 'en';

  return (
    <>
      <div className="navbar-progress-bar" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <header className={`navbar${isScrolled ? ' navbar--scrolled' : ''}`}>
        <div className="navbar-inner">
          <button type="button" className="navbar-brand" onClick={scrollToTop} aria-label="Scroll to top">
            <Image
              src="/images/NewLogo.png"
              alt=""
              className="navbar-logo"
              width={28}
              height={28}
              priority
              draggable={false}
            />
            <span className="navbar-wordmark">Jonas Jensen</span>
          </button>

          <nav aria-label="Primary">
            <ul className={`navbar-menu${menuOpen ? ' open' : ''}`}>
              <li>
                <button
                  type="button"
                  className={`nav-link${activeSection === 'focus' ? ' active' : ''}`}
                  onClick={() => scrollToSection('focus')}
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-link${activeSection === 'projects' ? ' active' : ''}`}
                  onClick={() => scrollToSection('projects')}
                >
                  {t('nav.projects')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-link${activeSection === 'credentials' ? ' active' : ''}`}
                  onClick={() => scrollToSection('credentials')}
                >
                  {t('nav.certificates')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`nav-link${activeSection === 'contact' ? ' active' : ''}`}
                  onClick={() => scrollToSection('contact')}
                >
                  {t('nav.contact')}
                </button>
              </li>
              <li className="nav-divider" aria-hidden="true" />
              {isMounted && (
                <li className="navbar-language">
                  <button
                    type="button"
                    className={`language-btn${currentLang === 'da' ? ' active' : ''}`}
                    onClick={() => changeLanguage('da')}
                    aria-label="Skift til dansk"
                  >
                    DA
                  </button>
                  <button
                    type="button"
                    className={`language-btn${currentLang === 'en' ? ' active' : ''}`}
                    onClick={() => changeLanguage('en')}
                    aria-label="Switch to English"
                  >
                    EN
                  </button>
                </li>
              )}
              <li>
                <a
                  href="/CV.pdf"
                  className="nav-cv-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  {t('nav.cv')}
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className={`navbar-hamburger${menuOpen ? ' open' : ''}`}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      {menuOpen && <div className="navbar-overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </>
  );
};

export default Navbar;
