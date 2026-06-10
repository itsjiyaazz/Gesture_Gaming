import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders gesture container div', () => {
  const { container } = render(<App />);
  const insertDiv = container.querySelector('#insert');
  expect(insertDiv).toBeInTheDocument();
});

