import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRocket, faCode, faBrain, faAtom } from '@fortawesome/free-solid-svg-icons';

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 5rem;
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

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    left: 40px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, var(--primary), var(--secondary), transparent);
    @media (max-width: 600px) {
      left: 20px;
    }
  }
`;

const Item = styled(motion.div)`
  display: flex;
  gap: 2rem;
  position: relative;
  padding-left: 80px;

  @media (max-width: 600px) {
    padding-left: 50px;
    gap: 1rem;
  }
`;

const IconWrapper = styled.div`
  position: absolute;
  left: 20px;
  top: 0;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--bg-deep);
  border: 2px solid var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  z-index: 2;
  box-shadow: 0 0 20px var(--primary-glow);

  @media (max-width: 600px) {
    left: 0px;
    width: 38px;
    height: 38px;
  }
`;

const ContentCard = styled.div`
  padding: 2rem;
  flex: 1;
`;

const DateText = styled.span`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 1px;
  display: block;
  margin-bottom: 0.5rem;
`;

const ItemTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const ItemSubtitle = styled.h4`
  font-size: 1rem;
  color: var(--text-muted);
  margin-bottom: 1rem;
  font-weight: 500;
`;

const Description = styled.p`
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-muted);
`;

function Experience() {
  const milestones = [
    {
      date: "2024 - Present",
      title: "Advanced System Architecture",
      subtitle: "Focus: AI & Low-level Systems",
      desc: "Deep-diving into C++ memory management and building JARVIS-style voice intelligence with persistent memory.",
      icon: faBrain
    },
    {
      date: "2023 - 2024",
      title: "Full-Stack Exploration",
      subtitle: "React & Electron Ecosystem",
      desc: "Mastered React and Electron.js by building real-world tools like audio-streamers and interactive educational platforms.",
      icon: faCode
    },
    {
      date: "2022 - 2023",
      title: "Physics & Logic Core",
      subtitle: "NEB Level Foundations",
      desc: "Strengthened mathematical and physical foundations, applying core principles to programming logic and system design.",
      icon: faAtom
    },
    {
      date: "2021 - 2022",
      title: "The Genesis",
      subtitle: "Self-Study Launch",
      desc: "Began the journey of autonomous learning, starting with basic web technologies and hardware engineering fundamentals.",
      icon: faRocket
    }
  ];

  return (
    <Container>
      <Header>
        <Title className="accent-gradient">Learning Journey</Title>
        <Subtitle>Evolution of my skills and experiments</Subtitle>
      </Header>

      <Timeline>
        {milestones.map((item, i) => (
          <Item
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <IconWrapper>
              <FontAwesomeIcon icon={item.icon} />
            </IconWrapper>
            <ContentCard className="glass-card">
              <DateText>{item.date}</DateText>
              <ItemTitle>{item.title}</ItemTitle>
              <ItemSubtitle>{item.subtitle}</ItemSubtitle>
              <Description>{item.desc}</Description>
            </ContentCard>
          </Item>
        ))}
      </Timeline>
    </Container>
  );
}

export default Experience;
