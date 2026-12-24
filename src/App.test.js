import { render, screen } from '@testing-library/react';
import App from './App';

test('renders home with competitions list', () => {
  render(<App />);
  expect(screen.getByText(/SimFut/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Copa Libertadores 2026/i })).toHaveAttribute(
    'href',
    '/copa-libertadores'
  );
  expect(screen.getByRole('link', { name: /Copa Libertadores 2027/i })).toHaveAttribute(
    'href',
    '/copa-libertadores-2027'
  );
  expect(screen.getByRole('link', { name: /Copa Sul-Americana/i })).toHaveAttribute(
    'href',
    '/copa-sul-americana'
  );
  expect(screen.getByRole('link', { name: /Copa do Brasil/i })).toHaveAttribute(
    'href',
    '/copa-do-brasil'
  );
  expect(screen.getByRole('link', { name: /Champions League 26\/27/i })).toHaveAttribute(
    'href',
    '/champions-league'
  );
  expect(screen.getByRole('link', { name: /Europa League 26\/27/i })).toHaveAttribute(
    'href',
    '/europa-league'
  );
  expect(screen.queryByRole('link', { name: /Copa do Mundo 2026/i })).not.toBeInTheDocument();
  expect(screen.queryByText(/competições disponíveis/i)).not.toBeInTheDocument();
});
