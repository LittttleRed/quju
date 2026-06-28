import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum TeamJoinRequestStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
}

@Entity({ name: 'team_join_requests' })
export class TeamJoinRequestEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'team_id', type: 'char', length: 36 })
  teamId!: string;

  @Column({ name: 'user_id', type: 'char', length: 36 })
  userId!: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: TeamJoinRequestStatus,
    default: TeamJoinRequestStatus.PENDING,
  })
  status!: TeamJoinRequestStatus;

  @Column({ name: 'apply_message', type: 'varchar', length: 255, nullable: true })
  applyMessage!: string | null;

  @Column({ name: 'reviewer_user_id', type: 'char', length: 36, nullable: true })
  reviewerUserId!: string | null;

  @Column({ name: 'reviewed_at', type: 'timestamp', nullable: true })
  reviewedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
