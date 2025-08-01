import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '../page';

// Mock the useToast hook
jest.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: jest.fn(),
  }),
}));

describe('Home Component', () => {
  it('renders the main heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', {
      name: /BigShots11/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it('renders the initial list of players', () => {
    render(<Home />);
    const playerListItems = screen.getAllByRole('listitem');
    // Filter for player list items, not match details
    const players = playerListItems.filter(item => item.textContent?.match(/^\d+\./));
    expect(players.length).toBe(6);
  });

  it('displays the correct number of spots left', () => {
    render(<Home />);
    const spotsLeftText = screen.getByText(/5 spots left!/i);
    expect(spotsLeftText).toBeInTheDocument();
  });

  it('renders the sign-up form', () => {
    render(<Home />);
    const input = screen.getByPlaceholderText('Enter your name to sign up');
    const button = screen.getByRole('button', { name: /Sign Up/i });
    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });
});
