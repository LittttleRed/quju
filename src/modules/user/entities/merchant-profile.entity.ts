import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'merchant_profiles' })
export class MerchantProfileEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id!: string;

  @Column({ name: 'user_id', type: 'char', length: 36, unique: true })
  userId!: string;

  @Column({ name: 'merchant_name', type: 'varchar', length: 128 })
  merchantName!: string;

  @Column({ name: 'merchant_nickname', type: 'varchar', length: 64 })
  merchantNickname!: string;

  @Column({ name: 'focus_tags', type: 'json', nullable: true })
  focusTags!: string[] | null;

  @Column({ name: 'contact_phone', type: 'varchar', length: 32, nullable: true })
  contactPhone!: string | null;

  @Column({ name: 'license_file_url', type: 'varchar', length: 255, nullable: true })
  licenseFileUrl!: string | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt!: Date;
}
