import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { ActivityEntity } from '../../activity/entities/activity.entity';
import { FriendshipEntity } from '../../social/entities/friendship.entity';
import { TeamMemberEntity } from '../../social/entities/team-member.entity';
import { UserProfileEntity } from './user-profile.entity';

export enum UserRole {
  PERSONAL = 'personal',
  MERCHANT = 'merchant',
}

export enum UserStatus {
  ACTIVE = 'active',
  PENDING_ACTIVATION = 'pending_activation',
  BANNED = 'banned',
}

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'email', type: 'varchar', length: 191, unique: true })
  email!: string;

  @Column({
    name: 'role',
    type: 'enum',
    enum: UserRole,
    default: UserRole.PERSONAL,
  })
  role!: UserRole;

  @Column({
    name: 'status',
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.ACTIVE,
  })
  status!: UserStatus;

  @Column({ name: 'email_verified_at', type: 'timestamp', nullable: true })
  emailVerifiedAt!: Date | null;

  @Column({ name: 'banned_until', type: 'timestamp', nullable: true })
  bannedUntil!: Date | null;

  @Column({ name: 'ban_reason', type: 'varchar', length: 255, nullable: true })
  banReason!: string | null;

  @Column({ name: 'last_login_at', type: 'timestamp', nullable: true })
  lastLoginAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;

  @OneToOne(() => UserProfileEntity, (profile) => profile.user)
  profile!: UserProfileEntity;

  @OneToMany(() => ActivityEntity, (activity) => activity.creator)
  createdActivities!: ActivityEntity[];

  @OneToMany(() => TeamMemberEntity, (member) => member.user)
  teamMemberships!: TeamMemberEntity[];

  @OneToMany(() => FriendshipEntity, (friendship) => friendship.requester)
  initiatedFriendships!: FriendshipEntity[];

  @OneToMany(() => FriendshipEntity, (friendship) => friendship.addressee)
  receivedFriendships!: FriendshipEntity[];
}
