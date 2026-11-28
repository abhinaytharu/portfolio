import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const Nav = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 80px;
  display: flex;
  align-items: center;
  transition: var(--transition-smooth);
  border-bottom: 1px solid transparent;

  &.scrolled {
    height: 70px;
    background: rgba(10, 10, 18, 0.75);
    backdrop-filter: blur(12px);
    border-color: var(--border-light);
  }
`;

const NavContainer = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.a`
  font-family: 'Outfit', sans-serif;
  font-size: 1.5rem;
  font-weight: 800;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-main);
  text-decoration: none;

  span {
    color: var(--primary);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2.5rem;

  @media (max-width: 868px) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  cursor: pointer;
  position: relative;
  transition: var(--transition-smooth);

  &:hover {
    color: var(--text-main);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--primary);
    transition: var(--transition-smooth);
  }

  &:hover::after {
    width: 100%;
  }
`;

const MenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--text-main);
  font-size: 1.25rem;
  cursor: pointer;

  @media (max-width: 868px) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100vh;
  background: var(--bg-deep);
  z-index: 2000;
  padding: 2rem;
  display: flex;
  flex-direction: column;
`;

const MobileHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4rem;
`;

const MobileLinks = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const MobileLink = styled(motion.a)`
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-main);
  text-decoration: none;
`;

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const items = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Journey' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Work' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollTo = (id, e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      <Nav className={scrolled ? 'scrolled' : ''} aria-label="Main navigation">
        <NavContainer>
          <Logo href="#header" aria-label="Abhinay Tharu - back to top">
            <span>ABHINAY</span>THARU
          </Logo>

          <NavLinks>
            {items.map(item => (
              <NavLink key={item.id} href={`#${item.id}`} onClick={(e) => scrollTo(item.id, e)}>
                {item.label}
              </NavLink>
            ))}
          </NavLinks>

          <MenuToggle
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(true)}
          >
            <FontAwesomeIcon icon={faBars} />
          </MenuToggle>
        </NavContainer>
      </Nav>

      <AnimatePresence>
        {isOpen && (
          <MobileMenu
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <MobileHeader>
              <Logo href="#header" onClick={() => setIsOpen(false)} aria-label="Abhinay Tharu - back to top">
                <span>A</span>T
              </Logo>
              <MenuToggle
                type="button"
                autoFocus
                aria-label="Close navigation menu"
                onClick={() => setIsOpen(false)}
              >
                <FontAwesomeIcon icon={faTimes} />
              </MenuToggle>
            </MobileHeader>
            <MobileLinks aria-label="Mobile navigation">
              {items.map((item, i) => (
                <MobileLink
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(item.id, e)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  {item.label}
                </MobileLink>
              ))}
            </MobileLinks>
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navigation;
