import { BadRequestException, NotFoundException } from '@nestjs/common';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import { DataSource } from 'typeorm';
import { AccountDeletionService } from './account-deletion.service';
import { User } from './entities/user.entity';

const USER = { id: 'u1', email: 'ana@example.com' };

function setup(user: typeof USER | null = USER) {
  const manager = {
    findOne: jest.fn().mockResolvedValue(user),
    find: jest.fn().mockResolvedValue([]),
    delete: jest.fn(),
    update: jest.fn(),
  };
  const dataSource = {
    transaction: (work: (m: typeof manager) => Promise<void>) => work(manager),
  } as unknown as DataSource;
  return { manager, service: new AccountDeletionService(dataSource) };
}

function entityFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entityFiles(path);
    return entry.name.endsWith('.entity.ts') ? [path] : [];
  });
}

describe('AccountDeletionService', () => {
  it('removes the user row last', async () => {
    const { manager, service } = setup();

    await service.deleteAccount('u1', 'ana@example.com');

    const calls = manager.delete.mock.calls;
    expect(calls[calls.length - 1]).toEqual([User, { id: 'u1' }]);
  });

  it('accepts the email regardless of case and spaces', async () => {
    const { manager, service } = setup();

    await service.deleteAccount('u1', '  ANA@example.com ');

    expect(manager.delete).toHaveBeenCalledWith(User, { id: 'u1' });
  });

  it('deletes nothing when the email does not match', async () => {
    const { manager, service } = setup();

    await expect(
      service.deleteAccount('u1', 'otra@example.com'),
    ).rejects.toThrow(BadRequestException);
    expect(manager.delete).not.toHaveBeenCalled();
    expect(manager.update).not.toHaveBeenCalled();
  });

  it('fails when the account no longer exists', async () => {
    const { service } = setup(null);

    await expect(
      service.deleteAccount('u1', 'ana@example.com'),
    ).rejects.toThrow(NotFoundException);
  });

  // A new table holding a user id must be added to the service, or the data
  // would silently survive the account.
  it('handles every entity that stores a user id', () => {
    const userColumn =
      /^\s+(userId|authorId|ownerId|followerId|followeeId|reporterId|recipientId|actorId)\??:/m;
    const source = readFileSync(
      join(__dirname, 'account-deletion.service.ts'),
      'utf8',
    );

    const missing = entityFiles(join(__dirname, '..'))
      .map((path) => readFileSync(path, 'utf8'))
      .filter((code) => userColumn.test(code))
      .map((code) => /export class (\w+)/.exec(code)![1])
      .filter(
        (name) =>
          !new RegExp(`manager\\.(delete|update)\\(${name},`).test(source),
      );

    expect(missing).toEqual([]);
  });
});
