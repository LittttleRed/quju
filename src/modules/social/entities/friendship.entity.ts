import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

import { UserEntity } from '../../user/entities/user.entity';

export enum FriendshipStatus {
  PENDING = 'pending',
  FOLLOWING = 'following',
  FRIEND = 'friend',
  BLOCKED = 'blocked',
}

@Entity({ name: 'friendships' })
@Unique('uq_friendship_requester_addressee', ['requesterId', 'addresseeId'])
export class FriendshipEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'requester_id', type: 'char', length: 36 })
  requesterId!: string;

  @Column({ name: 'addressee_id', type: 'char', length: 36 })
  addresseeId!: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: FriendshipStatus,
    default: FriendshipStatus.PENDING,
  })
  status!: FriendshipStatus;

  @Column({ name: 'accepted_at', type: 'timestamp', nullable: true })
  acceptedAt!: Date | null;

  @Column({ name: 'blocked_at', type: 'timestamp', nullable: true })
  blockedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;

  @ManyToOne(() => UserEntity, (user) => user.initiatedFriendships)
  @JoinColumn({ name: 'requester_id' })
  requester!: UserEntity;

  @ManyToOne(() => UserEntity, (user) => user.receivedFriendships)
  @JoinColumn({ name: 'addressee_id' })
  addressee!: UserEntity;
}
