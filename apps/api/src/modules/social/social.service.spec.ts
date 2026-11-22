import { SocialService } from './social.service';

jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}));

describe('SocialService.getComments', () => {
  it('returns the latest comments in chronological order', async () => {
    const newest = {
      id: 'newest',
      postId: 'post-1',
      authorId: 'user-1',
      body: 'latest',
      createdAt: new Date('2026-11-21T12:02:00Z'),
    };
    const older = {
      ...newest,
      id: 'older',
      body: 'earlier',
      createdAt: new Date('2026-11-21T12:01:00Z'),
    };
    const commentRepo = {
      find: jest.fn().mockResolvedValue([newest, older]),
    };
    const userRepo = {
      findBy: jest.fn().mockResolvedValue([
        {
          id: 'user-1',
          displayName: 'Ada',
          avatarIcon: 'person',
          avatarColor: '#000000',
        },
      ]),
    };
    const service = new SocialService(
      {} as never,
      {} as never,
      {} as never,
      commentRepo as never,
      {} as never,
      userRepo as never,
      {} as never,
      {} as never,
    );

    const comments = await service.getComments('post-1');

    expect(commentRepo.find).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { postId: 'post-1' },
        order: { createdAt: 'DESC' },
      }),
    );
    expect(comments.map((comment) => comment.id)).toEqual(['older', 'newest']);
  });
});

describe('SocialService.setReaction', () => {
  it('does not send another notification when the same reaction is selected', async () => {
    const save = jest.fn();
    const notificationSave = jest.fn();
    const service = new SocialService(
      { findOne: jest.fn().mockResolvedValue({ id: 'post-1' }) } as never,
      {} as never,
      {
        findOne: jest.fn().mockResolvedValue({ icon: 'flame' }),
        save,
      } as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {
        create: jest.fn((row) => row),
        save: notificationSave,
      } as never,
    );

    await service.setReaction('user-1', 'post-1', 'flame');

    expect(save).not.toHaveBeenCalled();
    expect(notificationSave).not.toHaveBeenCalled();
  });
});
