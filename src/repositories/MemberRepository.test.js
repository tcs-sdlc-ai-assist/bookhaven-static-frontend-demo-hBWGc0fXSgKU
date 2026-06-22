import { describe, it, expect, vi } from 'vitest';
import { MemberRepository } from './MemberRepository';

describe('MemberRepository', () => {
  it('should return all members', () => {
    const repo = new MemberRepository();
    repo.members = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ];
    expect(repo.getAllMembers()).toEqual([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ]);
  });

  it('should add a new member', () => {
    const repo = new MemberRepository();
    repo.members = [];
    repo.addMember({ id: 3, name: 'Charlie' });
    expect(repo.members.length).toBe(1);
    expect(repo.members[0].name).toBe('Charlie');
  });

  it('should handle error when adding duplicate member', () => {
    const repo = new MemberRepository();
    repo.members = [{ id: 1, name: 'Alice' }];
    expect(() => repo.addMember({ id: 1, name: 'Alice' })).toThrow();
  });
});
