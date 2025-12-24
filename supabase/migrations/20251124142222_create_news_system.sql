/*
  # News System for CNTPRO

  1. New Tables
    - `news_sources`
      - `id` (uuid, primary key)
      - `name` (text, source name like "Variety", "Deadline")
      - `rss_url` (text, RSS feed URL)
      - `website_url` (text, source website)
      - `is_active` (boolean, enable/disable source)
      - `category` (text, default category for source)
      - `last_fetched_at` (timestamptz, last successful fetch)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `news_categories`
      - `id` (uuid, primary key)
      - `name` (text, category name)
      - `slug` (text, URL-friendly identifier)
      - `description` (text, category description)
      - `color` (text, hex color for UI)
      - `icon` (text, icon identifier)
      - `sort_order` (integer, display order)
      - `created_at` (timestamptz)

    - `news_articles`
      - `id` (uuid, primary key)
      - `title` (text, article headline)
      - `excerpt` (text, article summary/preview)
      - `content` (text, full article content - optional)
      - `source_url` (text, original article URL)
      - `source_name` (text, source name)
      - `author` (text, article author)
      - `category` (text, article category)
      - `image_url` (text, featured image)
      - `published_at` (timestamptz, original publish date)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
      - `is_featured` (boolean, featured article)
      - `is_trending` (boolean, trending status)
      - `view_count` (integer, view tracking)
      - `like_count` (integer, likes)
      - `comment_count` (integer, comments)
      - `tags` (text[], article tags)
      - `ai_summary` (text, AI-generated summary)
      - `status` (text, draft/published/archived)
      - `source_id` (uuid, reference to news_sources)

  2. Security
    - Enable RLS on all tables
    - Public read access to published articles
    - Authenticated users can read all
    - Only service role can write

  3. Functions
    - Function to get trending articles by engagement
    - Function to increment view count
*/

-- Create news_sources table
CREATE TABLE IF NOT EXISTS news_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  rss_url text,
  website_url text,
  is_active boolean DEFAULT true,
  category text DEFAULT 'industry',
  last_fetched_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create news_categories table
CREATE TABLE IF NOT EXISTS news_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  color text DEFAULT '#6366f1',
  icon text DEFAULT 'zap',
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create news_articles table
CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  excerpt text,
  content text,
  source_url text NOT NULL UNIQUE,
  source_name text NOT NULL,
  author text,
  category text DEFAULT 'industry',
  image_url text,
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  is_featured boolean DEFAULT false,
  is_trending boolean DEFAULT false,
  view_count integer DEFAULT 0,
  like_count integer DEFAULT 0,
  comment_count integer DEFAULT 0,
  tags text[] DEFAULT ARRAY[]::text[],
  ai_summary text,
  status text CHECK (status IN ('draft', 'published', 'archived')) DEFAULT 'published',
  source_id uuid REFERENCES news_sources(id)
);

-- Enable RLS
ALTER TABLE news_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;

-- Public read access to published articles
CREATE POLICY "Anyone can read published articles"
  ON news_articles
  FOR SELECT
  TO public
  USING (status = 'published');

CREATE POLICY "Anyone can read categories"
  ON news_categories
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read active sources"
  ON news_sources
  FOR SELECT
  TO public
  USING (is_active = true);

-- Authenticated users can read all
CREATE POLICY "Authenticated users can read all articles"
  ON news_articles
  FOR SELECT
  TO authenticated
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_news_articles_published_at ON news_articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_articles_category ON news_articles(category);
CREATE INDEX IF NOT EXISTS idx_news_articles_status ON news_articles(status);
CREATE INDEX IF NOT EXISTS idx_news_articles_featured ON news_articles(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_news_articles_trending ON news_articles(is_trending) WHERE is_trending = true;
CREATE INDEX IF NOT EXISTS idx_news_articles_source_url ON news_articles(source_url);

-- Insert default categories
INSERT INTO news_categories (name, slug, description, color, icon, sort_order) VALUES
  ('Breaking News', 'breaking', 'Latest breaking news from the entertainment industry', '#ef4444', 'zap', 1),
  ('Industry', 'industry', 'Business news, deals, and industry developments', '#6366f1', 'briefcase', 2),
  ('Awards', 'awards', 'Award ceremonies, nominations, and winners', '#eab308', 'award', 3),
  ('Festivals', 'festivals', 'Film festivals and major events', '#8b5cf6', 'trophy', 4),
  ('Technology', 'technology', 'Technology and innovation in entertainment', '#06b6d4', 'cpu', 5),
  ('People', 'people', 'Celebrities, interviews, and personal stories', '#ec4899', 'users', 6)
ON CONFLICT (slug) DO NOTHING;

-- Insert default news sources
INSERT INTO news_sources (name, rss_url, website_url, is_active, category) VALUES
  ('Variety', 'https://variety.com/feed/', 'https://variety.com', true, 'industry'),
  ('Deadline', 'https://deadline.com/feed/', 'https://deadline.com', true, 'industry'),
  ('The Hollywood Reporter', 'https://www.hollywoodreporter.com/feed/', 'https://www.hollywoodreporter.com', true, 'industry'),
  ('IndieWire', 'https://www.indiewire.com/feed/', 'https://www.indiewire.com', true, 'festivals'),
  ('Entertainment Weekly', 'https://ew.com/feed/', 'https://ew.com', true, 'breaking')
ON CONFLICT DO NOTHING;

-- Function to get trending articles based on engagement score
CREATE OR REPLACE FUNCTION get_trending_articles(limit_count integer DEFAULT 10)
RETURNS TABLE (
  id uuid,
  title text,
  excerpt text,
  source_url text,
  source_name text,
  author text,
  category text,
  image_url text,
  published_at timestamptz,
  view_count integer,
  like_count integer,
  comment_count integer,
  tags text[],
  ai_summary text,
  engagement_score numeric
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    na.id,
    na.title,
    na.excerpt,
    na.source_url,
    na.source_name,
    na.author,
    na.category,
    na.image_url,
    na.published_at,
    na.view_count,
    na.like_count,
    na.comment_count,
    na.tags,
    na.ai_summary,
    (na.view_count * 1.0 + na.like_count * 5.0 + na.comment_count * 10.0)::numeric as engagement_score
  FROM news_articles na
  WHERE na.status = 'published'
    AND na.published_at >= NOW() - INTERVAL '7 days'
  ORDER BY engagement_score DESC, na.published_at DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to increment article view count
CREATE OR REPLACE FUNCTION increment_article_views(article_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE news_articles
  SET view_count = view_count + 1
  WHERE id = article_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;