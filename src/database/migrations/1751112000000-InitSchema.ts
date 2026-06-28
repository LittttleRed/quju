import type { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1751112000000 implements MigrationInterface {
  name = 'InitSchema1751112000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS users (
        id CHAR(36) NOT NULL PRIMARY KEY,
        email VARCHAR(191) NOT NULL UNIQUE,
        role ENUM('personal', 'merchant') NOT NULL DEFAULT 'personal',
        status ENUM('active', 'pending_activation', 'banned') NOT NULL DEFAULT 'active',
        email_verified_at TIMESTAMP NULL,
        banned_until TIMESTAMP NULL,
        ban_reason VARCHAR(255) NULL,
        last_login_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_users_role_status (role, status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS user_profiles (
        id CHAR(36) NOT NULL PRIMARY KEY,
        user_id CHAR(36) NOT NULL UNIQUE,
        avatar_url VARCHAR(255) NULL,
        nickname VARCHAR(64) NOT NULL UNIQUE,
        gender ENUM('unknown', 'male', 'female', 'other') NOT NULL DEFAULT 'unknown',
        birthday DATE NULL,
        bio VARCHAR(255) NULL,
        interest_tags JSON NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_user_profiles_user_id (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS merchant_profiles (
        id CHAR(36) NOT NULL PRIMARY KEY,
        user_id CHAR(36) NOT NULL UNIQUE,
        merchant_name VARCHAR(128) NOT NULL,
        merchant_nickname VARCHAR(64) NOT NULL,
        focus_tags JSON NULL,
        contact_phone VARCHAR(32) NULL,
        license_file_url VARCHAR(255) NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_merchant_profiles_user_id (user_id),
        INDEX idx_merchant_profiles_merchant_name (merchant_name),
        INDEX idx_merchant_profiles_merchant_nickname (merchant_nickname)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS merchant_verification_applications (
        id CHAR(36) NOT NULL PRIMARY KEY,
        user_id CHAR(36) NOT NULL,
        status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
        license_file_url VARCHAR(255) NOT NULL,
        submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        reviewed_at TIMESTAMP NULL,
        reviewer_admin_id CHAR(36) NULL,
        reject_reason VARCHAR(255) NULL,
        remark VARCHAR(255) NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_merchant_verification_user_status (user_id, status),
        INDEX idx_merchant_verification_reviewer_admin_id (reviewer_admin_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id CHAR(36) NOT NULL PRIMARY KEY,
        username VARCHAR(64) NOT NULL UNIQUE,
        display_name VARCHAR(64) NOT NULL,
        status ENUM('active', 'disabled') NOT NULL DEFAULT 'active',
        last_login_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_admins_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS admin_credentials (
        id CHAR(36) NOT NULL PRIMARY KEY,
        admin_id CHAR(36) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        password_updated_at TIMESTAMP NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_admin_credentials_admin_id (admin_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS activities (
        id CHAR(36) NOT NULL PRIMARY KEY,
        creator_id CHAR(36) NOT NULL,
        title VARCHAR(120) NOT NULL,
        summary VARCHAR(255) NOT NULL,
        description TEXT NULL,
        tags JSON NULL,
        start_time TIMESTAMP NULL,
        end_time TIMESTAMP NULL,
        registration_deadline TIMESTAMP NULL,
        location_name VARCHAR(255) NULL,
        location_address VARCHAR(255) NULL,
        latitude DECIMAL(10, 7) NULL,
        longitude DECIMAL(10, 7) NULL,
        fee_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
        capacity INT UNSIGNED NOT NULL DEFAULT 0,
        source_type ENUM('manual', 'ai_generated', 'template', 'cloned') NOT NULL DEFAULT 'manual',
        source_activity_id CHAR(36) NULL,
        status ENUM('draft', 'pending_review', 'published', 'rejected', 'offline', 'finished', 'cancelled') NOT NULL DEFAULT 'draft',
        status_reason VARCHAR(255) NULL,
        published_at TIMESTAMP NULL,
        cancelled_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_activities_creator_id (creator_id),
        INDEX idx_activities_status_start_time (status, start_time),
        INDEX idx_activities_registration_deadline (registration_deadline),
        INDEX idx_activities_source_activity_id (source_activity_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS activity_audit_records (
        id CHAR(36) NOT NULL PRIMARY KEY,
        activity_id CHAR(36) NOT NULL,
        audit_type ENUM('ai', 'manual', 'admin_offline', 'admin_restore') NOT NULL,
        result ENUM('pending', 'approved', 'rejected', 'requires_changes', 'offline', 'restored') NOT NULL,
        reviewer_admin_id CHAR(36) NULL,
        note VARCHAR(255) NULL,
        risk_tags JSON NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_activity_audit_activity_id (activity_id),
        INDEX idx_activity_audit_reviewer_admin_id (reviewer_admin_id),
        INDEX idx_activity_audit_type_result (audit_type, result)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS activity_registrations (
        id CHAR(36) NOT NULL PRIMARY KEY,
        activity_id CHAR(36) NOT NULL,
        user_id CHAR(36) NOT NULL,
        status ENUM('registered', 'waitlisted', 'cancelled', 'checked_in') NOT NULL DEFAULT 'registered',
        waitlist_order INT UNSIGNED NULL,
        registration_payload JSON NULL,
        confirmed_at TIMESTAMP NULL,
        waitlist_notified_at TIMESTAMP NULL,
        waitlist_expires_at TIMESTAMP NULL,
        cancelled_at TIMESTAMP NULL,
        checked_in_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_activity_registration_activity_user (activity_id, user_id),
        INDEX idx_activity_registrations_user_id (user_id),
        INDEX idx_activity_registrations_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS activity_checkins (
        id CHAR(36) NOT NULL PRIMARY KEY,
        activity_id CHAR(36) NOT NULL,
        user_id CHAR(36) NOT NULL,
        registration_id CHAR(36) NULL,
        checkin_method ENUM('qr', 'manual', 'gps') NOT NULL DEFAULT 'qr',
        status ENUM('pending', 'checked_in', 'invalid') NOT NULL DEFAULT 'pending',
        checkin_latitude DECIMAL(10, 7) NULL,
        checkin_longitude DECIMAL(10, 7) NULL,
        checked_in_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_activity_checkins_activity_user (activity_id, user_id),
        INDEX idx_activity_checkins_registration_id (registration_id),
        INDEX idx_activity_checkins_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS activity_reviews (
        id CHAR(36) NOT NULL PRIMARY KEY,
        activity_id CHAR(36) NOT NULL,
        user_id CHAR(36) NOT NULL,
        rating TINYINT UNSIGNED NOT NULL,
        content VARCHAR(500) NULL,
        tags JSON NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_activity_reviews_activity_user (activity_id, user_id),
        INDEX idx_activity_reviews_user_id (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS activity_summaries (
        id CHAR(36) NOT NULL PRIMARY KEY,
        activity_id CHAR(36) NOT NULL UNIQUE,
        author_user_id CHAR(36) NOT NULL,
        content TEXT NULL,
        media_urls JSON NULL,
        published_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_activity_summaries_author_user_id (author_user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS teams (
        id CHAR(36) NOT NULL PRIMARY KEY,
        owner_user_id CHAR(36) NOT NULL,
        name VARCHAR(80) NOT NULL,
        summary VARCHAR(255) NULL,
        announcement VARCHAR(255) NULL,
        tags JSON NULL,
        join_mode ENUM('public', 'approval') NOT NULL DEFAULT 'public',
        capacity INT UNSIGNED NOT NULL DEFAULT 200,
        status ENUM('active', 'disabled', 'dismissed') NOT NULL DEFAULT 'active',
        status_reason VARCHAR(255) NULL,
        dismissed_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_teams_owner_user_id (owner_user_id),
        INDEX idx_teams_status_name (status, name)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS team_members (
        id CHAR(36) NOT NULL PRIMARY KEY,
        team_id CHAR(36) NOT NULL,
        user_id CHAR(36) NOT NULL,
        role ENUM('owner', 'admin', 'member') NOT NULL DEFAULT 'member',
        joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_team_member_team_user (team_id, user_id),
        INDEX idx_team_members_user_id (user_id),
        INDEX idx_team_members_role (role)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS team_join_requests (
        id CHAR(36) NOT NULL PRIMARY KEY,
        team_id CHAR(36) NOT NULL,
        user_id CHAR(36) NOT NULL,
        status ENUM('pending', 'approved', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending',
        apply_message VARCHAR(255) NULL,
        reviewer_user_id CHAR(36) NULL,
        reviewed_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_team_join_request_team_user (team_id, user_id),
        INDEX idx_team_join_requests_status (status),
        INDEX idx_team_join_requests_reviewer_user_id (reviewer_user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS friendships (
        id CHAR(36) NOT NULL PRIMARY KEY,
        requester_id CHAR(36) NOT NULL,
        addressee_id CHAR(36) NOT NULL,
        status ENUM('pending', 'following', 'friend', 'blocked') NOT NULL DEFAULT 'pending',
        accepted_at TIMESTAMP NULL,
        blocked_at TIMESTAMP NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_friendship_requester_addressee (requester_id, addressee_id),
        INDEX idx_friendships_addressee_id (addressee_id),
        INDEX idx_friendships_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS friend_remarks (
        id CHAR(36) NOT NULL PRIMARY KEY,
        user_id CHAR(36) NOT NULL,
        friend_user_id CHAR(36) NOT NULL,
        remark VARCHAR(64) NULL,
        group_name VARCHAR(64) NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uq_friend_remarks_user_friend (user_id, friend_user_id),
        INDEX idx_friend_remarks_friend_user_id (friend_user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS friend_remarks;`);
    await queryRunner.query(`DROP TABLE IF EXISTS friendships;`);
    await queryRunner.query(`DROP TABLE IF EXISTS team_join_requests;`);
    await queryRunner.query(`DROP TABLE IF EXISTS team_members;`);
    await queryRunner.query(`DROP TABLE IF EXISTS teams;`);
    await queryRunner.query(`DROP TABLE IF EXISTS activity_summaries;`);
    await queryRunner.query(`DROP TABLE IF EXISTS activity_reviews;`);
    await queryRunner.query(`DROP TABLE IF EXISTS activity_checkins;`);
    await queryRunner.query(`DROP TABLE IF EXISTS activity_registrations;`);
    await queryRunner.query(`DROP TABLE IF EXISTS activity_audit_records;`);
    await queryRunner.query(`DROP TABLE IF EXISTS activities;`);
    await queryRunner.query(`DROP TABLE IF EXISTS admin_credentials;`);
    await queryRunner.query(`DROP TABLE IF EXISTS admins;`);
    await queryRunner.query(`DROP TABLE IF EXISTS merchant_verification_applications;`);
    await queryRunner.query(`DROP TABLE IF EXISTS merchant_profiles;`);
    await queryRunner.query(`DROP TABLE IF EXISTS user_profiles;`);
    await queryRunner.query(`DROP TABLE IF EXISTS users;`);
  }
}
