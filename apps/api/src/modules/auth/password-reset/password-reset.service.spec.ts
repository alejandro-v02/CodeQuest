import { BadRequestException } from '@nestjs/common';
import { MAX_ATTEMPTS, hashCode } from '../instructor/instructor-code.rules';
import { PasswordResetService } from './password-reset.service';

// These packages are ESM and only provide decorators and types here.
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }));
jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}));
jest.mock('../../mail/mail.service', () => ({ MailService: class {} }));
jest.mock('../../users/users.service', () => ({ UsersService: class {} }));

const SECRET = 'secret';
const EMAIL = 'ana@example.com';

function record(overrides: Record<string, unknown> = {}) {
  return {
    id: 'c1',
    codeHash: hashCode(EMAIL, '123456', SECRET),
    expiresAt: new Date(Date.now() + 60_000),
    attempts: 0,
    createdAt: new Date(0),
    ...overrides,
  };
}

function setup(options: { user?: unknown; latest?: unknown } = {}) {
  const { user = { id: 'u1', email: EMAIL }, latest = null } = options;
  const repo = {
    findOne: jest.fn().mockResolvedValue(latest),
    create: jest.fn((row: object) => row),
    save: jest.fn().mockResolvedValue({ id: 'c1' }),
    delete: jest.fn(),
    increment: jest.fn(),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
  };
  const users = {
    findByEmailInsensitive: jest.fn().mockResolvedValue(user),
    setPasswordHash: jest.fn(),
  };
  const mail = {
    sendPasswordResetCode: jest.fn().mockResolvedValue(undefined),
  };
  const config = { get: () => ({ accessSecret: SECRET }) };
  const service = new PasswordResetService(
    repo as never,
    users as never,
    mail as never,
    config as never,
  );
  return { service, repo, users, mail };
}

describe('PasswordResetService', () => {
  it('sends nothing for an unknown email, without failing', async () => {
    const { service, repo, mail } = setup({ user: null });

    await expect(service.requestCode(EMAIL)).resolves.toBeUndefined();

    expect(repo.save).not.toHaveBeenCalled();
    expect(mail.sendPasswordResetCode).not.toHaveBeenCalled();
  });

  it('mails a code and stores only its hash', async () => {
    const { service, repo, mail } = setup();

    await service.requestCode(' ANA@example.com ');

    const calls = mail.sendPasswordResetCode.mock.calls as [string, string][];
    const code = calls[0][1];
    expect(code).toMatch(/^\d{6}$/);
    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({
        email: EMAIL,
        codeHash: hashCode(EMAIL, code, SECRET),
      }),
    );
  });

  it('does not send a second code during the cooldown', async () => {
    const { service, mail } = setup({
      latest: record({ createdAt: new Date() }),
    });

    await service.requestCode(EMAIL);

    expect(mail.sendPasswordResetCode).not.toHaveBeenCalled();
  });

  it('changes the password when the code is right', async () => {
    const { service, users } = setup({ latest: record() });

    await service.resetPassword(EMAIL, '123456', 'new-password');

    expect(users.setPasswordHash).toHaveBeenCalledWith(
      'u1',
      expect.stringMatching(/^\$argon2/),
    );
  });

  it('counts a wrong guess and keeps the password', async () => {
    const { service, repo, users } = setup({ latest: record() });

    await expect(
      service.resetPassword(EMAIL, '000000', 'new-password'),
    ).rejects.toThrow(BadRequestException);

    expect(repo.increment).toHaveBeenCalledWith({ id: 'c1' }, 'attempts', 1);
    expect(users.setPasswordHash).not.toHaveBeenCalled();
  });

  it.each([
    ['expired', { expiresAt: new Date(Date.now() - 1000) }],
    ['locked', { attempts: MAX_ATTEMPTS }],
  ])('rejects the right code once it is %s', async (_, overrides) => {
    const { service, users } = setup({ latest: record(overrides) });

    await expect(
      service.resetPassword(EMAIL, '123456', 'new-password'),
    ).rejects.toThrow(BadRequestException);
    expect(users.setPasswordHash).not.toHaveBeenCalled();
  });
});
