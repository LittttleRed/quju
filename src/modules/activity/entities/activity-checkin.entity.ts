import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ActivityCheckinMethod {
  QR = 'qr',
  MANUAL = 'manual',
  GPS = 'gps',
}

export enum ActivityCheckinStatus {
  PENDING = 'pending',
  CHECKED_IN = 'checked_in',
  INVALID = 'invalid',
}

@Entity({ name: 'activity_checkins' })
export class ActivityCheckinEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'activity_id', type: 'char', length: 36 })
  activityId!: string;

  @Column({ name: 'user_id', type: 'char', length: 36 })
  userId!: string;

  @Column({ name: 'registration_id', type: 'char', length: 36, nullable: true })
  registrationId!: string | null;

  @Column({
    name: 'checkin_method',
    type: 'enum',
    enum: ActivityCheckinMethod,
    default: ActivityCheckinMethod.QR,
  })
  checkinMethod!: ActivityCheckinMethod;

  @Column({
    name: 'status',
    type: 'enum',
    enum: ActivityCheckinStatus,
    default: ActivityCheckinStatus.PENDING,
  })
  status!: ActivityCheckinStatus;

  @Column({ name: 'checkin_latitude', type: 'decimal', precision: 10, scale: 7, nullable: true })
  checkinLatitude!: string | null;

  @Column({ name: 'checkin_longitude', type: 'decimal', precision: 10, scale: 7, nullable: true })
  checkinLongitude!: string | null;

  @Column({ name: 'checked_in_at', type: 'timestamp', nullable: true })
  checkedInAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
