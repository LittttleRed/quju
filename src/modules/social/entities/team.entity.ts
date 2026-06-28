import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { TeamMemberEntity } from './team-member.entity';

export enum TeamJoinMode {
  PUBLIC = 'public',
  APPROVAL = 'approval',
}

export enum TeamStatus {
  ACTIVE = 'active',
  DISABLED = 'disabled',
  DISMISSED = 'dismissed',
}

@Entity({ name: 'teams' })
export class TeamEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'owner_user_id', type: 'char', length: 36 })
  ownerUserId!: string;

  @Column({ name: 'name', type: 'varchar', length: 80 })
  name!: string;

  @Column({ name: 'summary', type: 'varchar', length: 255, nullable: true })
  summary!: string | null;

  @Column({ name: 'announcement', type: 'varchar', length: 255, nullable: true })
  announcement!: string | null;

  @Column({ name: 'tags', type: 'json', nullable: true })
  tags!: string[] | null;

  @Column({
    name: 'join_mode',
    type: 'enum',
    enum: TeamJoinMode,
    default: TeamJoinMode.PUBLIC,
  })
  joinMode!: TeamJoinMode;

  @Column({ name: 'capacity', type: 'int', unsigned: true, default: 200 })
  capacity!: number;

  @Column({
    name: 'status',
    type: 'enum',
    enum: TeamStatus,
    default: TeamStatus.ACTIVE,
  })
  status!: TeamStatus;

  @Column({ name: 'status_reason', type: 'varchar', length: 255, nullable: true })
  statusReason!: string | null;

  @Column({ name: 'dismissed_at', type: 'timestamp', nullable: true })
  dismissedAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;

  @OneToMany(() => TeamMemberEntity, (member) => member.team)
  members!: TeamMemberEntity[];
}
