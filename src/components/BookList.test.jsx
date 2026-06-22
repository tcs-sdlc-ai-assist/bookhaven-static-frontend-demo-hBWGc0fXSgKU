import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import BookList from './BookList';

describe('BookList', () => {
  it('renders a list of books', () => {
    const books = [
      { id: 1, title: 'Book 1' },
      { id: 2, title: 'Book 2' },
    ];
    render(<BookList books={books} />);
    expect(screen.getByText('Book 1')).toBeInTheDocument();
    expect(screen.getByText('Book 2')).toBeInTheDocument();
  });

  it('renders no books message when list is empty', () => {
    render(<BookList books={[]} />);
    expect(screen.getByText(/no books/i)).toBeInTheDocument();
  });
});
