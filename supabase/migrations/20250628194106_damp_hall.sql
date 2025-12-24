/*
  # News System for CNTPRO

  1. New Tables
    - `news_articles`
      - `id` (uuid, primary key)
      - `title` (text, article headline)
      - `excerpt` (text, brief summary)
      - `content` (text, full article content)
      - `source_url` (text, original article URL)
      - `source_name` (text, publication name)
      - `author` (text, article author)
      - `category` (text, article category)
      - `image_url` (text, featured image)
      - `published_at` (timestamp, original publication date)
      - `created_at` (timestamp, when added to our system)
      - `updated_at` (timestamp, last update)
      - `is_featured` (boolean, featured article flag)
      - `is_trending` (boolean, trending article flag)
      - `view_count` (integer, number of views)
      - `like_count` (integer, number of likes)
      - `comment_count` (integer, number of comments)
      - `tags` (text array, article tags)
      - `ai_summary` (text, AI-generated summary)
      - `status` (text, publication status)

    - `news_sources`
      - `id` (uuid, primary key)
      - `name` (text, source name)
      - `url` (text, source website)
      - `rss_url` (text, RSS feed URL)
      - `logo_url` (text, source logo)
      - `is_active` (boolean, whether to fetch from this source)
      - `last_fetched_at` (timestamp, last fetch time)
      - `created_at` (timestamp)

    - `news_categories`
      - `id` (uuid, primary key)
      - `name` (text, category name)
      - `slug` (text, URL-friendly name)
      - `description` (text, category description)
      - `color` (text, category color for UI)
      - `icon` (text, lucide icon name)
      - `sort_order` (integer, display order)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for admin write access

  3. Indexes
    - Add indexes for performance on commonly queried fields
*/

-- Create news categories table
CREATE TABLE IF NOT EXISTS news_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text,
  color text DEFAULT '#6366f1',
  icon text DEFAULT 'newspaper',
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create news sources table
CREATE TABLE IF NOT EXISTS news_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  url text NOT NULL,
  rss_url text,
  logo_url text,
  is_active boolean DEFAULT true,
  last_fetched_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Create news articles table
CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  excerpt text,
  content text,
  source_url text NOT NULL,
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
  tags text[] DEFAULT '{}',
  ai_summary text,
  status text DEFAULT 'published' CHECK (status IN ('draft', 'published', 'archived')),
  source_id uuid REFERENCES news_sources(id)
);

-- Enable RLS
ALTER TABLE news_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Anyone can read news categories"
  ON news_categories
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can read active news sources"
  ON news_sources
  FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Anyone can read published news articles"
  ON news_articles
  FOR SELECT
  TO public
  USING (status = 'published');

-- Create policies for authenticated users to update view counts
CREATE POLICY "Authenticated users can update article views"
  ON news_articles
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_news_articles_published_at ON news_articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_articles_category ON news_articles(category);
CREATE INDEX IF NOT EXISTS idx_news_articles_featured ON news_articles(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_news_articles_trending ON news_articles(is_trending) WHERE is_trending = true;
CREATE INDEX IF NOT EXISTS idx_news_articles_status ON news_articles(status);
CREATE INDEX IF NOT EXISTS idx_news_articles_source ON news_articles(source_id);

-- Insert default categories
INSERT INTO news_categories (name, slug, description, color, icon, sort_order) VALUES
  ('Breaking News', 'breaking', 'Latest breaking news from the entertainment industry', '#ef4444', 'zap', 1),
  ('Industry', 'industry', 'Business news, deals, and industry developments', '#6366f1', 'briefcase', 2),
  ('Festivals', 'festivals', 'Film festivals, awards, and industry events', '#f59e0b', 'award', 3),
  ('Awards', 'awards', 'Award ceremonies, nominations, and winners', '#eab308', 'trophy', 4),
  ('Technology', 'technology', 'New technology, tools, and innovations in entertainment', '#06b6d4', 'cpu', 5),
  ('Business', 'business', 'Financial news, investments, and market trends', '#10b981', 'trending-up', 6),
  ('People', 'people', 'Celebrity news, interviews, and personal stories', '#ec4899', 'users', 7)
ON CONFLICT (slug) DO NOTHING;

-- Insert default news sources
INSERT INTO news_sources (name, url, rss_url, logo_url, is_active) VALUES
  ('Variety', 'https://variety.com', 'https://variety.com/feed/', 'https://variety.com/wp-content/themes/vip/pmc-variety-2017/assets/public/lazyload-fallback.png', true),
  ('Deadline Hollywood', 'https://deadline.com', 'https://deadline.com/feed/', 'https://deadline.com/wp-content/uploads/2021/11/deadline-logo.png', true),
  ('The Hollywood Reporter', 'https://www.hollywoodreporter.com', 'https://www.hollywoodreporter.com/feed/', 'https://www.hollywoodreporter.com/wp-content/themes/vip/pmc-the-hollywood-reporter-2017/assets/public/lazyload-fallback.png', true),
  ('Entertainment Weekly', 'https://ew.com', 'https://ew.com/feed/', 'https://ew.com/thmb/logo.png', true),
  ('IndieWire', 'https://www.indiewire.com', 'https://www.indiewire.com/feed/', 'https://www.indiewire.com/wp-content/themes/vip/pmc-indiewire-2017/assets/public/lazyload-fallback.png', true)
ON CONFLICT DO NOTHING;

-- Create function to update article view count
CREATE OR REPLACE FUNCTION increment_article_views(article_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE news_articles 
  SET view_count = view_count + 1,
      updated_at = now()
  WHERE id = article_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create function to get trending articles (high engagement in last 7 days)
CREATE OR REPLACE FUNCTION get_trending_articles(limit_count integer DEFAULT 10)
RETURNS TABLE (
  id uuid,
  title text,
  excerpt text,
  image_url text,
  source_name text,
  category text,
  published_at timestamptz,
  view_count integer,
  like_count integer,
  comment_count integer,
  engagement_score numeric
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    a.id,
    a.title,
    a.excerpt,
    a.image_url,
    a.source_name,
    a.category,
    a.published_at,
    a.view_count,
    a.like_count,
    a.comment_count,
    (a.view_count * 1.0 + a.like_count * 5.0 + a.comment_count * 10.0) as engagement_score
  FROM news_articles a
  WHERE a.status = 'published' 
    AND a.published_at > now() - interval '7 days'
  ORDER BY engagement_score DESC, a.published_at DESC
  LIMIT limit_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;