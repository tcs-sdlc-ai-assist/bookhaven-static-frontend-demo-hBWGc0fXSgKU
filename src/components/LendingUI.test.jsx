import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LendingUI from './LendingUI';

describe('LendingUI', () => {
  it('renders the lending UI', () => {
    render(<LendingUI />);
    expect(screen.getByText(/lend a book/i)).toBeInTheDocument();
  });

  it('handles lending a book', () => {
    const mockLendBook = vi.fn();
    render(<LendingUI lendBook={mockLendBook} />);
    const button = screen.getByRole('button', { name: /lend/i });
    fireEvent.click(button);
    expect(mockLendBook).toHaveBeenCalled();
  });
});
