import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faPalette, faDatabase } from '@fortawesome/free-solid-svg-icons';
import githubData from '../data/github.json';

const Container = styled.div`
  max-width: 1100px;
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

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const CategoryCard = styled(motion.div)`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const IconBox = styled.div`
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: var(--primary-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.2rem;
`;

const CategoryTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
`;

const SkillList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

const SkillItem = styled.div``;

const SkillInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.95rem;
`;

const SkillName = styled.span`
  font-weight: 500;
`;

const SkillPercent = styled.span`
  color: var(--text-muted);
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  overflow: hidden;
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(to right, var(--primary), var(--secondary));
  border-radius: 10px;
`;

const SyncNote = styled.p`
  text-align: center;
  color: var(--text-muted);
  font-size: 0.85rem;
  margin: -2rem 0 4rem;
`;

const TagCloud = styled.div`
  padding: 2.5rem;
  text-align: center;
`;

const TagTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
`;

const Tag = styled(motion.span)`
  padding: 8px 16px;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 12px;
  font-size: 0.9rem;
  color: var(--text-muted);
  transition: var(--transition-smooth);

  &:hover {
    border-color: var(--primary);
    color: var(--text-main);
    background: var(--primary-glow);
  }
`;

function Skills() {
  const githubLanguages = githubData.languages.slice(0, 6).map((lang) => ({
    name: lang.name,
    // Byte share can be tiny for auxiliary languages; keep the bar visible.
    level: Math.max(Math.round(lang.percent), 3),
    display: `${lang.repoCount} ${lang.repoCount === 1 ? 'repo' : 'repos'}`
  }));

  const categories = [
    {
      title: 'Languages',
      icon: faCode,
      skills: githubLanguages
    },
    {
      title: 'Web Tech',
      icon: faDatabase,
      skills: [
        { name: 'React', level: 85 },
        { name: 'Node.js', level: 75 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Electron.js', level: 80 }
      ]
    },
    {
      title: 'Specialized',
      icon: faPalette,
      skills: [
        { name: 'Voice Systems', level: 85 },
        { name: 'AI Integration', level: 80 },
        { name: 'System Design', level: 75 },
        { name: 'Hardware', level: 70 }
      ]
    }
  ];

  const extras = [
    'Physics', 'Mathematics', 'NEB Core', 'Linux', 'Git', 'Figma',
    'Storytelling', 'Video Editing', 'PC Building', 'UI Design'
  ];

  return (
    <Container>
      <Header>
        <Title className="accent-gradient">Skills & Expertise</Title>
        <Subtitle>Technologies I work with most frequently</Subtitle>
      </Header>

      <Grid>
        {categories.map((cat, i) => (
          <CategoryCard
            key={i}
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <CategoryHeader>
              <IconBox>
                <FontAwesomeIcon icon={cat.icon} />
              </IconBox>
              <CategoryTitle>{cat.title}</CategoryTitle>
            </CategoryHeader>

            <SkillList>
              {cat.skills.map((skill, si) => (
                <SkillItem key={si}>
                  <SkillInfo>
                    <SkillName>{skill.name}</SkillName>
                    <SkillPercent>{skill.display || `${skill.level}%`}</SkillPercent>
                  </SkillInfo>
                  <ProgressBar>
                    <ProgressFill
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + (si * 0.1) }}
                      viewport={{ once: true }}
                    />
                  </ProgressBar>
                </SkillItem>
              ))}
            </SkillList>
          </CategoryCard>
        ))}
      </Grid>

      <SyncNote>
        Languages above are measured from {githubData.projects.length} public GitHub repositories
        {' · '}synced {new Date(githubData.syncedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
      </SyncNote>

      <TagCloud className="glass-card">
        <TagTitle>Additional Tools & Knowledge</TagTitle>
        <Tags>
          {extras.map((tag, i) => (
            <Tag
              key={i}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {tag}
            </Tag>
          ))}
        </Tags>
      </TagCloud>
    </Container>
  );
}

export default Skills;
