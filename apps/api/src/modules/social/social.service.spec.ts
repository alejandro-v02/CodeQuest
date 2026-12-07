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
        create: jest.fn((row: object) => row),
        save: notificationSave,
      } as never,
    );

    await service.setReaction('user-1', 'post-1', 'flame');

    expect(save).not.toHaveBeenCalled();
    expect(notificationSave).not.toHaveBeenCalled();
  });
});

describe('SocialService.searchUsers', () => {
  function createSearchService() {
    const builder = {
      where: jest.fn(),
      andWhere: jest.fn(),
      orderBy: jest.fn(),
      addOrderBy: jest.fn(),
      setParameters: jest.fn(),
      take: jest.fn(),
      getMany: jest.fn().mockResolvedValue([]),
    };
    for (const method of [
      'where',
      'andWhere',
      'orderBy',
      'addOrderBy',
      'setParameters',
      'take',
    ] as const) {
      builder[method].mockReturnValue(builder);
    }

    const userRepo = { createQueryBuilder: jest.fn(() => builder) };
    const service = new SocialService(
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      userRepo as never,
      {} as never,
      {} as never,
    );
    return { builder, service };
  }

  it('orders exact username matches before applying the result limit', async () => {
    const { builder, service } = createSearchService();

    await service.searchUsers('viewer-1', 'ada');

    expect(builder.orderBy).toHaveBeenCalledWith(
      expect.stringContaining('LOWER(user.username) = LOWER(:exact)'),
      'ASC',
    );
    expect(builder.take).toHaveBeenCalledWith(20);
  });

  it('treats SQL wildcard characters as literal search input', async () => {
    const { builder, service } = createSearchService();

    await service.searchUsers('viewer-1', '100%_done');

    expect(builder.andWhere).toHaveBeenCalledWith(expect.any(String), {
      pattern: '%100\\%\\_done%',
    });
  });
});

describe('SocialService.getHeatmap', () => {
  it('starts at UTC midnight for the first day in the displayed window', async () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-11-22T02:48:00Z'));
    const queryBuilder = {
      select: jest.fn(),
      addSelect: jest.fn(),
      where: jest.fn(),
      andWhere: jest.fn(),
      groupBy: jest.fn(),
      getRawMany: jest.fn().mockResolvedValue([]),
    };
    for (const method of [
      'select',
      'addSelect',
      'where',
      'andWhere',
      'groupBy',
    ] as const) {
      queryBuilder[method].mockReturnValue(queryBuilder);
    }

    const service = new SocialService(
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      {} as never,
      { createQueryBuilder: jest.fn(() => queryBuilder) } as never,
      {} as never,
    );

    try {
      await service.getHeatmap('user-1', 'user-1');
      const [, params] = queryBuilder.andWhere.mock.calls[0] as unknown as [
        string,
        { since: Date },
      ];
      const { since } = params;
      expect(since.toISOString()).toBe('2025-11-23T00:00:00.000Z');
    } finally {
      jest.useRealTimers();
    }
  });
});
