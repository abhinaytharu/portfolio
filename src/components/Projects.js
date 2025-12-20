import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  color: var(--text-muted);
  font-size: 1.1rem;
`;

const FilterWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
`;

const FilterBtn = styled.button`
  padding: 10px 20px;
  border-radius: 12px;
  border: 1px solid var(--border-light);
  background: ${props => props.active ? 'var(--primary)' : 'var(--bg-surface)'};
  color: ${props => props.active ? 'white' : 'var(--text-muted)'};
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-smooth);

  &:hover {
    border-color: var(--primary);
    color: var(--text-main);
  }
`;

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 2rem;
`;

const ProjectCard = styled(motion.div)`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
`;

const ImagePlaceholder = styled.div`
  height: 180px;
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  border-bottom: 1px solid var(--border-light);
`;

const Body = styled.div`
  padding: 2rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const ProjectTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
`;

const Desc = styled.p`
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 2rem;
`;

const Tech = styled.span`
  font-size: 0.75rem;
  padding: 4px 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 6px;
  color: var(--text-muted);
`;

const Footer = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`;

const Link = styled.a`
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--text-main);
  font-weight: 500;
  opacity: 0.8;
  transition: var(--transition-smooth);

  &:hover {
    opacity: 1;
    color: var(--primary);
  }
`;

function Projects() {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'web', label: 'Web' },
    { id: 'ai', label: 'AI & Bots' },
    { id: 'desktop', label: 'Desktop' }
  ];

  const projects = [
    {
      id: 1,
      title: 'BabyBot Voice Assistant',
      desc: 'Self-learning AI voice assistant with persistent memory and adaptive NLP capabilities.',
      cat: 'ai',
      tech: ['Python', 'NLP', 'TensorFlow', 'PyAudio'],
      icon: '🤖'
    },
    {
      id: 2,
      title: 'Cosmic Portfolio',
      desc: 'A high-performance cinematic portfolio with Framer Motion and modern glassmorphism.',
      cat: 'web',
      tech: ['React', 'Framer Motion', 'Styled Components'],
      icon: '🌌'
    },
    {
      id: 3,
      title: 'Smart Audio YT',
      desc: 'Desktop wrapper for YouTube focused on audio-only streaming and background play.',
      cat: 'desktop',
      tech: ['Electron', 'TypeScript', 'YouTube Core'],
      icon: '🎵'
    },
    {
      id: 4,
      title: 'HTML Physics Labs',
      desc: 'Interactive education tool for demonstrating complex physics concepts like electromagnetism.',
      cat: 'web',
      tech: ['HTML5', 'Canvas', 'JavaScript'],
      icon: '⚡'
    }
  ];

  const filtered = filter === 'all' ? projects : projects.filter(p => p.cat === filter);

  return (
    <Container>
      <Header>
        <Title className="accent-gradient">Featured Work</Title>
        <Subtitle>Selection of my favorite experiments and projects</Subtitle>
      </Header>

      <FilterWrapper>
        {categories.map(c => (
          <FilterBtn
            key={c.id}
            active={filter === c.id}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </FilterBtn>
        ))}
      </FilterWrapper>

      <Grid layout>
        <AnimatePresence mode="popLayout">
          {filtered.map(p => (
            <ProjectCard
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="glass-card"
            >
              <ImagePlaceholder>
                <motion.div whileHover={{ scale: 1.2, rotate: 10 }}>{p.icon}</motion.div>
              </ImagePlaceholder>
              <Body>
                <ProjectTitle>{p.title}</ProjectTitle>
                <Desc>{p.desc}</Desc>
                <TechList>
                  {p.tech.map((t, i) => <Tech key={i}>{t}</Tech>)}
                </TechList>
                <Footer>
                  <Link href="#"><FontAwesomeIcon icon={faGithub} /> Code</Link>
                  <Link href="#"><FontAwesomeIcon icon={faExternalLinkAlt} /> Demo</Link>
                </Footer>
              </Body>
            </ProjectCard>
          ))}
        </AnimatePresence>
      </Grid>
    </Container>
  );
}

export default Projects;
