import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the navbar and the dashboard page title', () => {
  render(<App />);

  expect(screen.getByText('OnTime')).toBeInTheDocument();
  expect(screen.getByText('Dashboard')).toBeInTheDocument();
});
