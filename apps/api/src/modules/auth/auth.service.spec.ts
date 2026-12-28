import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import * as argon2 from 'argon2';
import { AuthService } from './auth.service';

// These packages are ESM and only provide types and decorators here.
jest.mock('@nestjs/config', () => ({ ConfigService: class {} }));
jest.mock('@nestjs/jwt', () => ({ JwtService: class {} }));
jest.mock('../users/users.service', () => ({ UsersService: class {} }));

const CURRENT = 'clave-actual-1';
// Marker: the test hashes CURRENT itself, so the real hash is computed per call.
const HASH_OF_CURRENT = 'hash-of-current';

async function setup(passwordHash: string | null) {
  const user = {
    id: 'u1',
    email: 'ana@example.com',
    displayName: 'Ana',
    passwordHash:
      passwordHash === HASH_OF_CURRENT
        ? await argon2.hash(CURRENT)
        : passwordHash,
  };
  const users = {
    findById: jest.fn().mockResolvedValue(user),
    setPasswordHash: jest.fn(),
  };
  const jwt = { sign: jest.fn().mockReturnValue('signed-token') };
  const config = {
    get: () => ({
      accessSecret: 'a',
      refreshSecret: 'r',
      accessExpiresIn: '15m',
      refreshExpiresIn: '7d',
    }),
  };
  const service = new AuthService(
    users as never,
    jwt as never,
    config as never,
  );
  return { service, users };
}

describe('AuthService.changePassword', () => {
  it('stores the new hash and returns a fresh session', async () => {
    const { service, users } = await setup(HASH_OF_CURRENT);

    const result = await service.changePassword('u1', CURRENT, 'clave-nueva-2');

    expect(users.setPasswordHash).toHaveBeenCalledWith(
      'u1',
      expect.stringMatching(/^\$argon2/),
    );
    const [, newHash] = users.setPasswordHash.mock.calls[0] as [string, string];
    expect(await argon2.verify(newHash, 'clave-nueva-2')).toBe(true);
    expect(result.accessToken).toBe('signed-token');
    expect(result.refreshToken).toBe('signed-token');
    expect(result.user.email).toBe('ana@example.com');
  });

  it('rejects a wrong current password without changing anything', async () => {
    const { service, users } = await setup(HASH_OF_CURRENT);

    await expect(
      service.changePassword('u1', 'otra-clave-9', 'clave-nueva-2'),
    ).rejects.toThrow(UnauthorizedException);
    expect(users.setPasswordHash).not.toHaveBeenCalled();
  });

  it('rejects reusing the current password', async () => {
    const { service, users } = await setup(HASH_OF_CURRENT);

    await expect(
      service.changePassword('u1', CURRENT, CURRENT),
    ).rejects.toThrow(BadRequestException);
    expect(users.setPasswordHash).not.toHaveBeenCalled();
  });

  it('tells accounts without a password to use the reset code', async () => {
    const { service, users } = await setup(null);

    await expect(
      service.changePassword('u1', CURRENT, 'clave-nueva-2'),
    ).rejects.toThrow(BadRequestException);
    expect(users.setPasswordHash).not.toHaveBeenCalled();
  });
});
