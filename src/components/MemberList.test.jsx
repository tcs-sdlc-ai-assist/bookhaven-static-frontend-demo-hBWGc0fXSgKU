import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import MemberList from './MemberList';

describe('MemberList', () => {
  it('renders a list of members', () => {
    const members = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ];
    render(<MemberList members={members} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('renders no members message when list is empty', () => {
    render(<MemberList members={[]} />);
    expect(screen.getByText(/no members/i)).toBeInTheDocument();
  });
});
