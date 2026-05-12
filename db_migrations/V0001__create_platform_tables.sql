
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id),
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  background_type TEXT DEFAULT 'color',
  background_value TEXT DEFAULT '#0a0a0a',
  music_url TEXT,
  music_title TEXT,
  badges TEXT[] DEFAULT '{}',
  view_count BIGINT DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id),
  platform TEXT NOT NULL,
  url TEXT NOT NULL,
  display_order INT DEFAULT 0
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_profiles_user_id ON profiles(user_id);
CREATE INDEX idx_social_links_profile_id ON social_links(profile_id);
