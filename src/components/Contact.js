import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faYoutube } from '@fortawesome/free-brands-svg-icons';

const Container = styled.div`
  max-width: 1000px;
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

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;

  @media (max-width: 868px) {
    grid-template-columns: 1fr;
  }
`;

const InfoPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InfoTile = styled(motion.div)`
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

const IconBox = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: var(--primary-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.2rem;
`;

const TileContent = styled.div``;

const TileLabel = styled.p`
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const TileValue = styled.p`
  font-weight: 600;
`;

const FormCard = styled.div`
  padding: 2.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  color: var(--text-muted);
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-light);
  border-radius: 10px;
  color: var(--text-main);
  font-family: inherit;
  transition: var(--transition-smooth);

  &:focus {
    outline: none;
    border-color: var(--primary);
    background: rgba(255, 255, 255, 0.05);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-light);
  border-radius: 10px;
  color: var(--text-main);
  font-family: inherit;
  min-height: 120px;
  resize: vertical;
  transition: var(--transition-smooth);

  &:focus {
    outline: none;
    border-color: var(--primary);
    background: rgba(255, 255, 255, 0.05);
  }
`;

function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    const name = data.get('name');
    const email = data.get('email');
    const message = data.get('message');

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);

    // No backend is configured, so hand the message to the visitor's email app.
    window.location.href = `mailto:abhinaytharu5@gmail.com?subject=${subject}&body=${body}`;

    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const contactData = [
    { icon: faEnvelope, label: "Email", value: "abhinaytharu5@gmail.com" },
    { icon: faGithub, label: "GitHub", value: "@abhinaytharu" },
    { icon: faYoutube, label: "YouTube", value: "@eliteabhinay" }
  ];

  return (
    <Container>
      <Header>
        <Title className="accent-gradient">Get In Touch</Title>
        <Subtitle>Let's discuss new projects or opportunities</Subtitle>
      </Header>

      <Layout>
        <InfoPanel>
          {contactData.map((item, i) => (
            <InfoTile
              key={i}
              className="glass-card"
              whileHover={{ x: 10 }}
            >
              <IconBox>
                <FontAwesomeIcon icon={item.icon} />
              </IconBox>
              <TileContent>
                <TileLabel>{item.label}</TileLabel>
                <TileValue>{item.value}</TileValue>
              </TileContent>
            </InfoTile>
          ))}
        </InfoPanel>

        <FormCard className="glass-card">
          <form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="contact-name">Full Name</Label>
              <Input id="contact-name" name="name" type="text" placeholder="John Doe" required />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="contact-email">Email Address</Label>
              <Input id="contact-email" name="email" type="email" placeholder="john@example.com" required />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="contact-message">Message</Label>
              <TextArea id="contact-message" name="message" placeholder="Tell me about your project..." required />
            </FormGroup>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ color: '#10b981', fontWeight: 600, textAlign: 'center' }}
                >
                  Your message is ready in your email app — please press Send.
                </motion.div>
              ) : (
                <button type="submit" className="btn-premium btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <FontAwesomeIcon icon={faPaperPlane} />
                  Send Message
                </button>
              )}
            </AnimatePresence>
          </form>
        </FormCard>
      </Layout>
    </Container>
  );
}

export default Contact;