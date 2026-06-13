-- Create gallery_images table
CREATE TABLE gallery_images (
  id SERIAL PRIMARY KEY,
  gallery_id TEXT NOT NULL,
  url TEXT NOT NULL,
  caption TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Add indexes
CREATE INDEX idx_gallery_images_gallery_id ON gallery_images(gallery_id);

-- Add RLS policies
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Anyone can view images
CREATE POLICY gallery_images_select ON gallery_images 
  FOR SELECT USING (true);

-- Only authenticated users can insert/update/delete
CREATE POLICY gallery_images_insert ON gallery_images 
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY gallery_images_update ON gallery_images 
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY gallery_images_delete ON gallery_images 
  FOR DELETE USING (auth.role() = 'authenticated');
