import { render, screen } from '@testing-library/react';
import App from './App';

test('renders contact form header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Contact Form/i);
  expect(headerElement).toBeInTheDocument();
});
