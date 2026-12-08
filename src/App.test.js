import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the church welcome page and visit links', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /Find your place/i })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /Plan your visit/i }).length).toBeGreaterThan(0);
});
