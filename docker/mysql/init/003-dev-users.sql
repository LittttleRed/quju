INSERT IGNORE INTO users (
  id,
  email,
  role,
  status,
  email_verified_at,
  created_at,
  updated_at
) VALUES
  (
    '0b4f0f8f-6f7f-4b9a-a4fb-8f72dfb94c01',
    'dev-user@quju.local',
    'personal',
    'active',
    UTC_TIMESTAMP(),
    UTC_TIMESTAMP(),
    UTC_TIMESTAMP()
  ),
  (
    'dbf5d1b7-a3af-4f42-a3bb-a4cbcc2ce9b2',
    'merchant-dev@quju.local',
    'merchant',
    'active',
    UTC_TIMESTAMP(),
    UTC_TIMESTAMP(),
    UTC_TIMESTAMP()
  );

INSERT IGNORE INTO user_profiles (
  id,
  user_id,
  nickname,
  gender,
  bio,
  interest_tags,
  created_at,
  updated_at
) VALUES
  (
    '7cd6ce9a-510a-475b-a9c7-c9a1f595b8c2',
    '0b4f0f8f-6f7f-4b9a-a4fb-8f72dfb94c01',
    'dev-user',
    'unknown',
    'Default local development user',
    JSON_ARRAY('citywalk', 'movie'),
    UTC_TIMESTAMP(),
    UTC_TIMESTAMP()
  ),
  (
    '6a80767a-e5db-4b28-9257-d2e33b533412',
    'dbf5d1b7-a3af-4f42-a3bb-a4cbcc2ce9b2',
    'merchant-dev',
    'unknown',
    'Default local merchant user',
    JSON_ARRAY('exhibition', 'coffee'),
    UTC_TIMESTAMP(),
    UTC_TIMESTAMP()
  );

INSERT IGNORE INTO merchant_profiles (
  id,
  user_id,
  merchant_name,
  merchant_nickname,
  focus_tags,
  created_at,
  updated_at
) VALUES (
  'c6ee4ff3-e470-4a26-a3d4-fc5d026ea299',
  'dbf5d1b7-a3af-4f42-a3bb-a4cbcc2ce9b2',
  'Quju Merchant Dev',
  'merchant-dev',
  JSON_ARRAY('exhibition', 'coffee'),
  UTC_TIMESTAMP(),
  UTC_TIMESTAMP()
);
