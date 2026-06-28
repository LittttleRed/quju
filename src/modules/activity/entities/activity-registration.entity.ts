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
import { ActivityEntity } from './activity.entity';

export enum ActivityRegistrationStatus {
  REGISTERED = 'registered',
  WAITLISTED = 'waitlisted',
  CANCELLED = 'cancelled',
  CHECKED_IN = 'checked_in',
}

@Entity({ name: 'activity_registrations' })
@Unique('uq_activity_registration_activity_user', ['activityId', 'userId'])
export class ActivityRegistrationEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'activity_id', type: 'char', length: 36 })
  activityId!: string;

  @Column({ name: 'user_id', type: 'char', length: 36 })
  userId!: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: ActivityRegistrationStatus,
    default: ActivityRegistrationStatus.REGISTERED,
  })
  status!: ActivityRegistrationStatus;

  @Column({ name: 'waitlist_order', type: 'int', unsigned: true, nullable: true })
  waitlistOrder!: number | null;

  @Column({ name: 'registration_payload', type: 'json', nullable: true })
  registrationPayload!: Record<string, unknown> | null;

  @Column({ name: 'confirmed_at', type: 'timestamp', nullable: true })
  confirmedAt!: Date | null;

  @Column({ name: 'waitlist_notified_at', type: 'timestamp', nullable: true })
  waitlistNotifiedAt!: Date | null;

  @Column({ name: 'waitlist_expires_at', type: 'timestamp', nullable: true })
  waitlistExpiresAt!: Date | null;

  @Column({ name: 'cancelled_at', type: 'timestamp', nullable: true })
  cancelledAt!: Date | null;

  @Column({ name: 'checked_in_at', type: 'timestamp', nullable: true })
  checkedInAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;

  @ManyToOne(() => ActivityEntity, (activity) => activity.registrations)
  @JoinColumn({ name: 'activity_id' })
  activity!: ActivityEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;
}
