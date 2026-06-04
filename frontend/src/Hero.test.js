import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Hero from '../src/landing_page/home/Hero';

test('render hero image', () => {
  render(<Hero />);

  const heroImage = screen.getByAltText('HeroImage');

  expect(heroImage).toHaveAttribute('src', 'media/homeHero.png');
});