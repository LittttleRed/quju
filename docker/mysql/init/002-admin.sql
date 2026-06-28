INSERT IGNORE INTO admins (
  id,
  username,
  display_name,
  status,
  created_at,
  updated_at
) VALUES (
  '72d2b656-9fbc-4bb8-9a0f-b9ffe9dc5dec',
  'admin',
  'Platform Admin',
  'active',
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
);

INSERT IGNORE INTO admin_credentials (
  id,
  admin_id,
  password_hash,
  password_updated_at,
  created_at,
  updated_at
) VALUES (
  'd0e1911e-b5ca-41bd-8481-dc32e3adf250',
  '72d2b656-9fbc-4bb8-9a0f-b9ffe9dc5dec',
  '$2b$10$0rViIkEY0M1T85eRLhuHseTpalVqlRKcmAJ9JG56ISXVu9k4BXT0G',
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
);
