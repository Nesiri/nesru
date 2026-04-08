import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const myNameElement = screen.getByText(/Nesru/i);
  expect(myNameElement).toBeInTheDocument();
});
