import React, { Suspense, lazy, useEffect } from 'react';
import styled from 'styled-components';
import { motion, MotionConfig, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const Header = lazy(() => import('./components/Header'));
const About = lazy(() => import('./components/About'));
const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Contact = lazy(() => import('./components/Contact'));
const Navigation = lazy(() => import('./components/Navigation'));

const AppContainer = styled.div`
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  position: relative;
  z-index: 1;
`;

const Section = styled(motion.section)`
  padding: 100px 0;
  position: relative;
`;

const Cursor = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 20px;
  height: 20px;
  background: var(--primary);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  display: none;

  @media (min-width: 768px) {
    display: block;
  }
`;

function App() {
  // Motion values update outside React's render cycle, so mousemove events
  // no longer re-render the whole app on every frame.
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 30, stiffness: 250, mass: 0.5 });
  const springY = useSpring(cursorY, { damping: 30, stiffness: 250, mass: 0.5 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX - 10);
      cursorY.set(e.clientY - 10);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY, reduceMotion]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <AppContainer>
        <div className="mesh-gradient" aria-hidden="true" />
        {!reduceMotion && <Cursor style={{ x: springX, y: springY }} aria-hidden="true" />}

        <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'white' }}>Loading Cosmic Experience...</div>}>
          <Navigation />
          <ContentWrapper>
            <Header />

            <Section
              id="about"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionVariants}
            >
              <About />
            </Section>

            <Section
              id="experience"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionVariants}
            >
              <Experience />
            </Section>

            <Section
              id="skills"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionVariants}
            >
              <Skills />
            </Section>

            <Section
              id="projects"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionVariants}
            >
              <Projects />
            </Section>

            <Section
              id="contact"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={sectionVariants}
            >
              <Contact />
            </Section>
          </ContentWrapper>
        </Suspense>
      </AppContainer>
    </MotionConfig>
  );
}

export default App;
