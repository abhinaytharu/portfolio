import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faMapMarkerAlt, faEnvelope, faLightbulb, faGraduationCap } from '@fortawesome/free-solid-svg-icons';

const AboutContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto;
`;

const SectionHeader = styled.div`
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

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 3rem;
  
  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const DescriptionCard = styled.div`
  padding: 2.5rem;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
`;

const InfoItem = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.25rem;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 18px;
  transition: var(--transition-smooth);

  &:hover {
    background: var(--bg-card);
    border-color: var(--primary);
    transform: translateX(10px);
  }
`;

const IconWrapper = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: var(--primary-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.1rem;
`;

const InfoContent = styled.div``;

const Label = styled.p`
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 2px;
`;

const Value = styled.p`
  font-weight: 600;
  font-size: 1rem;
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-muted);
  margin-bottom: 1.5rem;

  strong {
    color: var(--text-main);
    font-weight: 600;
  }
`;

function About() {
  const infoItems = [
    { icon: faUser, label: "Name", value: "Abhinay Tharu" },
    { icon: faEnvelope, label: "Email", value: "abhinaytharu5@gmail.com" },
    { icon: faLightbulb, label: "Focus", value: "Web, AI & Systems" },
    { icon: faGraduationCap, label: "Education", value: "Self-Taught Developer" },
    { icon: faMapMarkerAlt, label: "Approach", value: "Hands-on Learning" }
  ];

  return (
    <AboutContainer>
      <SectionHeader>
        <Title className="accent-gradient">About Me</Title>
        <Subtitle>Personal story and background</Subtitle>
      </SectionHeader>

      <Layout>
        <DescriptionCard className="glass-card">
          <Paragraph>
            I'm a <strong>Self-Learner & Developer</strong> who finds joy in the process of building and understanding how things work. My journey isn't just about code; it's about constant exploration—from <strong>C/C++ and Web Systems</strong> to the intricacies of <strong>AI and Physics</strong>.
          </Paragraph>
          <Paragraph>
            I believe in the power of <strong>learning through doing</strong>. Every project I undertake is a step towards solving real-world problems. Whether it's crafting smart voice assistants or optimizing Windows systems, I prioritize value and impact.
          </Paragraph>
          <Paragraph>
            Currently, I'm deep-diving into <strong>neural interface concepts</strong> and building tools that make digital life more efficient. I'm driven by curiosity and a desire to build a "JARVIS-style" intelligence for everyone.
          </Paragraph>
        </DescriptionCard>

        <InfoGrid>
          {infoItems.map((item, index) => (
            <InfoItem
              key={index}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <IconWrapper>
                <FontAwesomeIcon icon={item.icon} />
              </IconWrapper>
              <InfoContent>
                <Label>{item.label}</Label>
                <Value>{item.value}</Value>
              </InfoContent>
            </InfoItem>
          ))}
        </InfoGrid>
      </Layout>
    </AboutContainer>
  );
}

export default About;
