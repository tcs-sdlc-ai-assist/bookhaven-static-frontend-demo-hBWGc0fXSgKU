import { describe, it, expect, vi } from 'vitest';
import { BookRepository } from './BookRepository';

describe('BookRepository', () => {
  it('should return all books', () => {
    const repo = new BookRepository();
    repo.books = [
      { id: 1, title: 'Book 1' },
      { id: 2, title: 'Book 2' },
    ];
    expect(repo.getAllBooks()).toEqual([
      { id: 1, title: 'Book 1' },
      { id: 2, title: 'Book 2' },
    ]);
  });

  it('should add a new book', () => {
    const repo = new BookRepository();
    repo.books = [];
    repo.addBook({ id: 3, title: 'Book 3' });
    expect(repo.books.length).toBe(1);
    expect(repo.books[0].title).toBe('Book 3');
  });

  it('should handle error when adding duplicate book', () => {
    const repo = new BookRepository();
    repo.books = [{ id: 1, title: 'Book 1' }];
    expect(() => repo.addBook({ id: 1, title: 'Book 1' })).toThrow();
  });
});
