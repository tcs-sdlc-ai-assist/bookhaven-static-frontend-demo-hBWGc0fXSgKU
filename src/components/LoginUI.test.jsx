import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LoginUI from './LoginUI';

describe('LoginUI', () => {
  it('renders login form', () => {
    render(<LoginUI />);
    expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  it('calls onLogin with username and password', () => {
    const mockOnLogin = vi.fn();
    render(<LoginUI onLogin={mockOnLogin} />);
    fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'user1' } });
    fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'pass1' } });
    fireEvent.click(screen.getByRole('button', { name: /login/i }));
    expect(mockOnLogin).toHaveBeenCalledWith('user1', 'pass1');
  });

  it('shows error on empty submit', () => {
    render(<LoginUI />);
    fireEvent.click(screen.getByRole('button', { name: /login/i }));
    expect(screen.getByText(/please enter username and password/i)).toBeInTheDocument();
  });
});
