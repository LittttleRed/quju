import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum ActivityAuditType {
  AI = 'ai',
  MANUAL = 'manual',
  ADMIN_OFFLINE = 'admin_offline',
  ADMIN_RESTORE = 'admin_restore',
}

export enum ActivityAuditResult {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  REQUIRES_CHANGES = 'requires_changes',
  OFFLINE = 'offline',
  RESTORED = 'restored',
}

@Entity({ name: 'activity_audit_records' })
export class ActivityAuditRecordEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'activity_id', type: 'char', length: 36 })
  activityId!: string;

  @Column({ name: 'audit_type', type: 'enum', enum: ActivityAuditType })
  auditType!: ActivityAuditType;

  @Column({ name: 'result', type: 'enum', enum: ActivityAuditResult })
  result!: ActivityAuditResult;

  @Column({ name: 'reviewer_admin_id', type: 'char', length: 36, nullable: true })
  reviewerAdminId!: string | null;

  @Column({ name: 'note', type: 'varchar', length: 255, nullable: true })
  note!: string | null;

  @Column({ name: 'risk_tags', type: 'json', nullable: true })
  riskTags!: string[] | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
