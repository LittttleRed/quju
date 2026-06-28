import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { UserEntity } from '../../user/entities/user.entity';
import { ActivityRegistrationEntity } from './activity-registration.entity';

export enum ActivityStatus {
  DRAFT = 'draft',
  PENDING_REVIEW = 'pending_review',
  PUBLISHED = 'published',
  REJECTED = 'rejected',
  OFFLINE = 'offline',
  FINISHED = 'finished',
  CANCELLED = 'cancelled',
}

export enum ActivitySourceType {
  MANUAL = 'manual',
  AI_GENERATED = 'ai_generated',
  TEMPLATE = 'template',
  CLONED = 'cloned',
}

@Entity({ name: 'activities' })
export class ActivityEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'creator_id', type: 'char', length: 36 })
  creatorId!: string;

  @Column({ name: 'title', type: 'varchar', length: 120 })
  title!: string;

  @Column({ name: 'summary', type: 'varchar', length: 255 })
  summary!: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'tags', type: 'json', nullable: true })
  tags!: string[] | null;

  @Column({ name: 'start_time', type: 'timestamp', nullable: true })
  startTime!: Date | null;

  @Column({ name: 'end_time', type: 'timestamp', nullable: true })
  endTime!: Date | null;

  @Column({ name: 'registration_deadline', type: 'timestamp', nullable: true })
  registrationDeadline!: Date | null;

  @Column({ name: 'location_name', type: 'varchar', length: 255, nullable: true })
  locationName!: string | null;

  @Column({ name: 'location_address', type: 'varchar', length: 255, nullable: true })
  locationAddress!: string | null;

  @Column({ name: 'latitude', type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude!: string | null;

  @Column({ name: 'longitude', type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude!: string | null;

  @Column({ name: 'fee_amount', type: 'decimal', precision: 10, scale: 2, default: '0.00' })
  feeAmount!: string;

  @Column({ name: 'capacity', type: 'int', unsigned: true, default: 0 })
  capacity!: number;

  @Column({
    name: 'source_type',
    type: 'enum',
    enum: ActivitySourceType,
    default: ActivitySourceType.MANUAL,
  })
  sourceType!: ActivitySourceType;

  @Column({ name: 'source_activity_id', type: 'char', length: 36, nullable: true })
  sourceActivityId!: string | null;

  @Column({
    name: 'status',
    type: 'enum',
    enum: ActivityStatus,
    default: ActivityStatus.DRAFT,
  })
  status!: ActivityStatus;

  @Column({ name: 'status_reason', type: 'varchar', length: 255, nullable: true })
  statusReason!: string | null;

  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt!: Date | null;

  @Column({ name: 'cancelled_at', type: 'timestamp', nullable: true })
  cancelledAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;

  @ManyToOne(() => UserEntity, (user) => user.createdActivities)
  @JoinColumn({ name: 'creator_id' })
  creator!: UserEntity;

  @OneToMany(() => ActivityRegistrationEntity, (registration) => registration.activity)
  registrations!: ActivityRegistrationEntity[];
}
