import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders golden path message', () => {
  render(<App />);
  const messageElement = screen.getByText(/you are using the golden path/i);
  expect(messageElement).toBeInTheDocument();
});
