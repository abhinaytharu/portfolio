import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the hero and navigation once lazy sections load', async () => {
  render(<App />);

  // The hero copy is rendered by a lazily imported component.
  expect(await screen.findByText(/hello, i am/i, {}, { timeout: 10000 })).toBeInTheDocument();
  expect(screen.getByText('About')).toBeInTheDocument();
  expect(screen.getByText('Get In Touch')).toBeInTheDocument();
}, 20000);
