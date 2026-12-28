import { isAdminEmail } from './admin-emails';

describe('isAdminEmail', () => {
  const admins = ['admin@example.com'];

  it('accepts a listed email whatever its case', () => {
    expect(isAdminEmail('Admin@Example.com', admins)).toBe(true);
  });

  it('rejects other emails and a missing one', () => {
    expect(isAdminEmail('otra@example.com', admins)).toBe(false);
    expect(isAdminEmail(undefined, admins)).toBe(false);
  });

  it('lets nobody in when no admin is configured', () => {
    expect(isAdminEmail('admin@example.com', [])).toBe(false);
  });
});
