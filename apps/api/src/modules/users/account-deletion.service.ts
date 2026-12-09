import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource, EntityManager, In } from 'typeorm';
import { AiInteraction } from '../ai/entities/ai-interaction.entity';
import { AnalyticsEvent } from '../analytics/entities/analytics-event.entity';
import { InstructorCode } from '../auth/instructor/instructor-code.entity';
import { PasswordResetCode } from '../auth/password-reset/password-reset-code.entity';
import { UserProgress } from '../courses/entities/user-progress.entity';
import { Attempt } from '../exercises/entities/attempt.entity';
import { ExerciseReport } from '../exercises/entities/exercise-report.entity';
import { UserExerciseHistory } from '../exercises/entities/user-exercise-history.entity';
import { Streak } from '../gamification/entities/streak.entity';
import { UserAchievement } from '../gamification/entities/user-achievement.entity';
import { XpEvent } from '../gamification/entities/xp-event.entity';
import { GroupMember } from '../groups/entities/group-member.entity';
import { Group } from '../groups/entities/group.entity';
import { LeagueMembership } from '../leagues/entities/league-membership.entity';
import { Follow } from '../social/entities/follow.entity';
import { Notification } from '../social/entities/notification.entity';
import { PostComment } from '../social/entities/post-comment.entity';
import { PostReaction } from '../social/entities/post-reaction.entity';
import { PostReport } from '../social/entities/post-report.entity';
import { Post } from '../social/entities/post.entity';
import { User } from './entities/user.entity';

// Permanently erases an account (required by Play Store and by Colombia's
// habeas data law). User ids are plain columns, not foreign keys, so nothing
// cascades: every table that stores one has to be listed here.
@Injectable()
export class AccountDeletionService {
  constructor(private readonly dataSource: DataSource) {}

  // Typing the account's own email is the confirmation: it works for every
  // account, including GitHub and instructor ones that have no password.
  async deleteAccount(userId: string, confirmEmail: string): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const user = await manager.findOne(User, { where: { id: userId } });
      if (!user) {
        throw new NotFoundException('La cuenta no existe.');
      }
      if (user.email.toLowerCase() !== confirmEmail.trim().toLowerCase()) {
        throw new BadRequestException(
          'El correo no coincide con el de tu cuenta.',
        );
      }

      await this.deleteSocialData(manager, userId);
      await this.deleteGroups(manager, userId);
      await this.deleteLearningData(manager, userId);

      // Usage metrics hold no personal data: keeping them without the id
      // preserves the totals.
      await manager.update(AnalyticsEvent, { userId }, { userId: null });
      await manager.update(AiInteraction, { userId }, { userId: null });

      await manager.delete(InstructorCode, { email: user.email });
      await manager.delete(PasswordResetCode, {
        email: user.email.toLowerCase(),
      });
      await manager.delete(User, { id: userId });
    });
  }

  private async deleteSocialData(
    manager: EntityManager,
    userId: string,
  ): Promise<void> {
    const postIds = (
      await manager.find(Post, {
        where: { authorId: userId },
        select: { id: true },
      })
    ).map((post) => post.id);
    // The user's own comments, plus whatever others wrote under their posts.
    const commentIds = (
      await manager.find(PostComment, {
        where: [{ authorId: userId }, { postId: In(postIds) }],
        select: { id: true },
      })
    ).map((comment) => comment.id);

    await manager.delete(PostReport, { reporterId: userId });
    await manager.delete(PostReport, {
      targetId: In([...postIds, ...commentIds]),
    });
    await manager.delete(PostReaction, { userId });
    await manager.delete(PostReaction, { postId: In(postIds) });
    await manager.delete(Notification, { recipientId: userId });
    await manager.delete(Notification, { actorId: userId });
    await manager.delete(PostComment, { id: In(commentIds) });
    await manager.delete(Post, { authorId: userId });
    await manager.delete(Follow, { followerId: userId });
    await manager.delete(Follow, { followeeId: userId });
  }

  // A group cannot outlive its owner: nobody else can manage it.
  private async deleteGroups(
    manager: EntityManager,
    userId: string,
  ): Promise<void> {
    const ownedIds = (
      await manager.find(Group, {
        where: { ownerId: userId },
        select: { id: true },
      })
    ).map((group) => group.id);

    await manager.delete(GroupMember, { groupId: In(ownedIds) });
    await manager.delete(GroupMember, { userId });
    await manager.delete(Group, { ownerId: userId });
    await manager.delete(LeagueMembership, { userId });
  }

  private async deleteLearningData(
    manager: EntityManager,
    userId: string,
  ): Promise<void> {
    await manager.delete(UserProgress, { userId });
    await manager.delete(Attempt, { userId });
    await manager.delete(UserExerciseHistory, { userId });
    await manager.delete(ExerciseReport, { userId });
    await manager.delete(XpEvent, { userId });
    await manager.delete(Streak, { userId });
    await manager.delete(UserAchievement, { userId });
  }
}
