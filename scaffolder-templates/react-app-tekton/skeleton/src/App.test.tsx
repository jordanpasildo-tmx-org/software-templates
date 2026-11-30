import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders golden path template badge', () => {
  render(<App />);
  const badgeElement = screen.getByText(/golden path/i);
  expect(badgeElement).toBeInTheDocument();
});
