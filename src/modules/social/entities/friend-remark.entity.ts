import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'friend_remarks' })
export class FriendRemarkEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'user_id', type: 'char', length: 36 })
  userId!: string;

  @Column({ name: 'friend_user_id', type: 'char', length: 36 })
  friendUserId!: string;

  @Column({ name: 'remark', type: 'varchar', length: 64, nullable: true })
  remark!: string | null;

  @Column({ name: 'group_name', type: 'varchar', length: 64, nullable: true })
  groupName!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
