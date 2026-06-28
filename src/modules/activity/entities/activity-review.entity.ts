import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'activity_reviews' })
export class ActivityReviewEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'activity_id', type: 'char', length: 36 })
  activityId!: string;

  @Column({ name: 'user_id', type: 'char', length: 36 })
  userId!: string;

  @Column({ name: 'rating', type: 'tinyint', unsigned: true })
  rating!: number;

  @Column({ name: 'content', type: 'varchar', length: 500, nullable: true })
  content!: string | null;

  @Column({ name: 'tags', type: 'json', nullable: true })
  tags!: string[] | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
