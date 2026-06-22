import { describe, it, expect, vi } from 'vitest';
import { LoanService } from './LoanService';

describe('LoanService', () => {
  it('should lend a book to a member', () => {
    const loanService = new LoanService();
    loanService.loans = [];
    loanService.lendBook(1, 2);
    expect(loanService.loans.length).toBe(1);
    expect(loanService.loans[0]).toEqual({ bookId: 1, memberId: 2 });
  });

  it('should not lend the same book twice', () => {
    const loanService = new LoanService();
    loanService.loans = [{ bookId: 1, memberId: 2 }];
    expect(() => loanService.lendBook(1, 3)).toThrow();
  });

  it('should return a book', () => {
    const loanService = new LoanService();
    loanService.loans = [{ bookId: 1, memberId: 2 }];
    loanService.returnBook(1);
    expect(loanService.loans.length).toBe(0);
  });

  it('should handle error when returning a book not on loan', () => {
    const loanService = new LoanService();
    loanService.loans = [];
    expect(() => loanService.returnBook(99)).toThrow();
  });
});
