import { useState, useEffect } from 'react';
import { supabase, NewsArticle, NewsCategory, hasSupabaseConfig } from '../lib/supabase';

// Mock data for when Supabase is not configured
const mockCategories: NewsCategory[] = [
  {
    id: '1',
    name: 'Breaking News',
    slug: 'breaking',
    description: 'Latest breaking news from the entertainment industry',
    color: '#ef4444',
    icon: 'zap',
    sort_order: 1,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Industry',
    slug: 'industry',
    description: 'Business news, deals, and industry developments',
    color: '#6366f1',
    icon: 'briefcase',
    sort_order: 2,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Awards',
    slug: 'awards',
    description: 'Award ceremonies, nominations, and winners',
    color: '#eab308',
    icon: 'award',
    sort_order: 3,
    created_at: new Date().toISOString()
  }
];

const mockArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Major Studio Announces New Streaming Platform',
    excerpt: 'A leading entertainment company reveals plans for a revolutionary streaming service that will change how we consume content.',
    content: null,
    source_url: 'https://example.com/article1',
    source_name: 'Entertainment Weekly',
    author: 'John Smith',
    category: 'industry',
    image_url: 'https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=800',
    published_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_featured: true,
    is_trending: true,
    view_count: 15420,
    like_count: 892,
    comment_count: 156,
    tags: ['streaming', 'technology', 'business'],
    ai_summary: 'Major entertainment company announces new streaming platform with innovative features.',
    status: 'published',
    source_id: '1'
  },
  {
    id: '2',
    title: 'Sundance Film Festival Announces 2024 Lineup',
    excerpt: 'The prestigious film festival reveals an exciting selection of independent films from emerging and established filmmakers.',
    content: null,
    source_url: 'https://example.com/article2',
    source_name: 'Variety',
    author: 'Sarah Johnson',
    category: 'awards',
    image_url: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
    published_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_featured: true,
    is_trending: false,
    view_count: 8934,
    like_count: 567,
    comment_count: 89,
    tags: ['sundance', 'film festival', 'independent film'],
    ai_summary: 'Sundance reveals diverse lineup featuring breakthrough independent films.',
    status: 'published',
    source_id: '2'
  },
  {
    id: '3',
    title: 'AI Technology Revolutionizes Film Production',
    excerpt: 'New artificial intelligence tools are transforming how movies are made, from pre-production to post-production workflows.',
    content: null,
    source_url: 'https://example.com/article3',
    source_name: 'The Hollywood Reporter',
    author: 'Mike Chen',
    category: 'industry',
    image_url: 'https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=800',
    published_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_featured: false,
    is_trending: true,
    view_count: 12456,
    like_count: 734,
    comment_count: 203,
    tags: ['ai', 'technology', 'film production'],
    ai_summary: 'AI tools are streamlining film production processes across the industry.',
    status: 'published',
    source_id: '3'
  }
];

export function useNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [categories, setCategories] = useState<NewsCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = async (category?: string, limit = 20) => {
    try {
      setLoading(true);
      
      if (!hasSupabaseConfig) {
        // Use mock data when Supabase is not configured
        let filteredArticles = mockArticles;
        if (category && category !== 'all') {
          filteredArticles = mockArticles.filter(article => article.category === category);
        }
        setArticles(filteredArticles.slice(0, limit));
        setLoading(false);
        return;
      }

      let query = supabase
        .from('news_articles')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(limit);

      if (category && category !== 'all') {
        query = query.eq('category', category);
      }

      const { data, error } = await query;

      if (error) throw error;
      setArticles(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch articles');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      if (!hasSupabaseConfig) {
        setCategories(mockCategories);
        return;
      }

      const { data, error } = await supabase
        .from('news_categories')
        .select('*')
        .order('sort_order');

      if (error) throw error;
      setCategories(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch categories');
    }
  };

  const getFeaturedArticles = async (limit = 3) => {
    try {
      if (!hasSupabaseConfig) {
        return mockArticles.filter(article => article.is_featured).slice(0, limit);
      }

      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .eq('status', 'published')
        .eq('is_featured', true)
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to fetch featured articles:', err);
      return [];
    }
  };

  const getTrendingArticles = async (limit = 5) => {
    try {
      if (!hasSupabaseConfig) {
        return mockArticles.filter(article => article.is_trending).slice(0, limit);
      }

      const { data, error } = await supabase
        .rpc('get_trending_articles', { limit_count: limit });

      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Failed to fetch trending articles:', err);
      return [];
    }
  };

  const incrementViewCount = async (articleId: string) => {
    try {
      if (!hasSupabaseConfig) {
        // Update mock data
        setArticles(prev => prev.map(article => 
          article.id === articleId 
            ? { ...article, view_count: article.view_count + 1 }
            : article
        ));
        return;
      }

      await supabase.rpc('increment_article_views', { article_id: articleId });
    } catch (err) {
      console.error('Failed to increment view count:', err);
    }
  };

  const searchArticles = async (query: string, limit = 20) => {
    try {
      setLoading(true);
      
      if (!hasSupabaseConfig) {
        const filtered = mockArticles.filter(article =>
          article.title.toLowerCase().includes(query.toLowerCase()) ||
          article.excerpt?.toLowerCase().includes(query.toLowerCase()) ||
          article.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        setArticles(filtered.slice(0, limit));
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('news_articles')
        .select('*')
        .eq('status', 'published')
        .or(`title.ilike.%${query}%,excerpt.ilike.%${query}%,tags.cs.{${query}}`)
        .order('published_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      setArticles(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search articles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchArticles();
  }, []);

  return {
    articles,
    categories,
    loading,
    error,
    fetchArticles,
    getFeaturedArticles,
    getTrendingArticles,
    incrementViewCount,
    searchArticles,
    refetch: () => fetchArticles()
  };
}