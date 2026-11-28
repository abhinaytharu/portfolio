import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faDownload, faArrowDown } from '@fortawesome/free-solid-svg-icons';

const HeaderContainer = styled.header`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  padding-top: 80px;
  text-align: center;
`;

const HeroContent = styled(motion.div)`
  max-width: 900px;
  z-index: 2;
`;

const Greeting = styled(motion.p)`
  font-size: 1.1rem;
  font-weight: 500;
  color: var(--primary);
  margin-bottom: 1rem;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

const Name = styled(motion.h1)`
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.1;
  letter-spacing: -2px;
`;

const Title = styled(motion.h2)`
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-weight: 500;
  color: var(--text-muted);
  margin-bottom: 2rem;
`;

const Description = styled(motion.p)`
  font-size: 1.15rem;
  line-height: 1.7;
  color: var(--text-muted);
  margin: 0 auto 3rem;
  max-width: 650px;
`;

const CTAContainer = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 4rem;
`;

const SocialContainer = styled(motion.div)`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
`;

const IconButton = styled(motion.a)`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-main);
  font-size: 1.25rem;
  transition: var(--transition-smooth);
  text-decoration: none;

  &:hover {
    background: var(--primary-glow);
    border-color: var(--primary);
    transform: translateY(-5px);
    color: white;
  }
`;

const ScrollDown = styled(motion.button)`
  position: absolute;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--text-muted);
  font-size: 0.9rem;
  cursor: pointer;
  background: none;
  border: none;
  font-family: inherit;

  &:hover {
    color: var(--primary);
  }
`;

function Header() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeaderContainer id="header">
      <HeroContent
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Greeting variants={itemVariants}>Hello, I am</Greeting>
        <Name variants={itemVariants}>
          <span className="text-gradient">Abhinay</span>
          <br />
          <span className="accent-gradient">Tharu.</span>
        </Name>
        <Title variants={itemVariants}>Self-Learner & Full-Stack Developer</Title>
        <Description variants={itemVariants}>
          Curious by nature, developer by choice. I build digital experiences
          with a focus on clean code and interactive design. Passionate about
          C/C++, AI, and creating tools that solve real problems.
        </Description>

        <CTAContainer variants={itemVariants}>
          <a
            className="btn-premium btn-primary"
            href={`${process.env.PUBLIC_URL}/resume.pdf`}
            download="Abhinay_Tharu_Resume.pdf"
          >
            <FontAwesomeIcon icon={faDownload} />
            Download Resume
          </a>
          <button className="btn-premium btn-secondary" onClick={scrollToAbout}>
            Explore My Work
          </button>
        </CTAContainer>

        <SocialContainer variants={itemVariants}>
          <IconButton href="https://github.com/abhinaytharu" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FontAwesomeIcon icon={faGithub} />
          </IconButton>
          <IconButton href="https://youtube.com/@eliteabhinay" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <FontAwesomeIcon icon={faYoutube} />
          </IconButton>
          <IconButton href="mailto:abhinaytharu5@gmail.com" aria-label="Email">
            <FontAwesomeIcon icon={faEnvelope} />
          </IconButton>
        </SocialContainer>
      </HeroContent>

      <ScrollDown
        type="button"
        aria-label="Scroll to about section"
        onClick={scrollToAbout}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Scroll Down</span>
        <FontAwesomeIcon icon={faArrowDown} />
      </ScrollDown>
    </HeaderContainer>
  );
}

export default Header;