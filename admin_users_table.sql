-- Create admin_users table for user management
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'editor')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add RLS policies
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Only admins can manage users
CREATE POLICY admin_users_select ON admin_users 
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY admin_users_insert ON admin_users 
  FOR INSERT WITH CHECK (
    auth.role() = 'authenticated' AND 
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.email() AND role = 'admin'
    )
  );

CREATE POLICY admin_users_delete ON admin_users 
  FOR DELETE USING (
    auth.role() = 'authenticated' AND 
    EXISTS (
      SELECT 1 FROM admin_users 
      WHERE email = auth.email() AND role = 'admin'
    )
  );
