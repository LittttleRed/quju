import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum MerchantVerificationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Entity({ name: 'merchant_verification_applications' })
export class MerchantVerificationApplicationEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'user_id', type: 'char', length: 36 })
  userId!: string;

  @Column({
    name: 'status',
    type: 'enum',
    enum: MerchantVerificationStatus,
    default: MerchantVerificationStatus.PENDING,
  })
  status!: MerchantVerificationStatus;

  @Column({ name: 'license_file_url', type: 'varchar', length: 255 })
  licenseFileUrl!: string;

  @CreateDateColumn({ name: 'submitted_at', type: 'timestamp' })
  submittedAt!: Date;

  @Column({ name: 'reviewed_at', type: 'timestamp', nullable: true })
  reviewedAt!: Date | null;

  @Column({ name: 'reviewer_admin_id', type: 'char', length: 36, nullable: true })
  reviewerAdminId!: string | null;

  @Column({ name: 'reject_reason', type: 'varchar', length: 255, nullable: true })
  rejectReason!: string | null;

  @Column({ name: 'remark', type: 'varchar', length: 255, nullable: true })
  remark!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
