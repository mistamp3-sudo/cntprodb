import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export interface Profile {
  id: string;
  full_name: string;
  profession: string;
  bio: string;
  location: string;
  profile_image_url: string;
  cover_image_url: string;
  joined_date: string;
  total_views: number;
  followers_count: number;
  is_founder: boolean;
  founder_number: number | null;
  founder_granted_at: string | null;
}

export interface PortfolioItem {
  id: string;
  title: string;
  type: string;
  thumbnail_url: string;
  video_url: string;
  description: string;
  duration: string;
  views: number;
  likes: number;
  comments_count: number;
  awards: string[];
}

export interface Experience {
  id: string;
  role: string;
  project: string;
  year: string;
  type: string;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  category: string;
}

export function useProfile(userId?: string) {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const profileId = userId || user?.id;

  useEffect(() => {
    if (!profileId) {
      setLoading(false);
      return;
    }

    loadProfile();
  }, [profileId]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', profileId)
        .maybeSingle();

      if (profileError) throw profileError;
      setProfile(profileData);

      const { data: portfolioData, error: portfolioError } = await supabase
        .from('portfolio_items')
        .select(`
          *,
          portfolio_awards (award_name)
        `)
        .eq('user_id', profileId)
        .order('created_at', { ascending: false });

      if (portfolioError) throw portfolioError;

      const formattedPortfolio = portfolioData?.map(item => ({
        ...item,
        awards: item.portfolio_awards?.map((a: any) => a.award_name) || []
      })) || [];
      setPortfolio(formattedPortfolio);

      const { data: experiencesData, error: experiencesError } = await supabase
        .from('experiences')
        .select('*')
        .eq('user_id', profileId)
        .order('year', { ascending: false });

      if (experiencesError) throw experiencesError;
      setExperiences(experiencesData || []);

      const { data: achievementsData, error: achievementsError } = await supabase
        .from('achievements')
        .select('*')
        .eq('user_id', profileId)
        .order('year', { ascending: false });

      if (achievementsError) throw achievementsError;
      setAchievements(achievementsData || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);

    if (!error) {
      await loadProfile();
    }

    return { error };
  };

  const addPortfolioItem = async (item: Omit<PortfolioItem, 'id' | 'awards'>, awards: string[] = []) => {
    if (!user) return { error: 'Not authenticated' };

    const { data, error } = await supabase
      .from('portfolio_items')
      .insert({
        user_id: user.id,
        title: item.title,
        type: item.type,
        thumbnail_url: item.thumbnail_url,
        video_url: item.video_url,
        description: item.description,
        duration: item.duration,
      })
      .select()
      .single();

    if (error) return { error };

    if (awards.length > 0 && data) {
      const awardsToInsert = awards.map(award => ({
        portfolio_item_id: data.id,
        award_name: award,
      }));

      await supabase.from('portfolio_awards').insert(awardsToInsert);
    }

    await loadProfile();
    return { error: null };
  };

  const addExperience = async (experience: Omit<Experience, 'id'>) => {
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase
      .from('experiences')
      .insert({
        user_id: user.id,
        ...experience,
      });

    if (!error) {
      await loadProfile();
    }

    return { error };
  };

  const addAchievement = async (achievement: Omit<Achievement, 'id'>) => {
    if (!user) return { error: 'Not authenticated' };

    const { error } = await supabase
      .from('achievements')
      .insert({
        user_id: user.id,
        ...achievement,
      });

    if (!error) {
      await loadProfile();
    }

    return { error };
  };

  return {
    profile,
    portfolio,
    experiences,
    achievements,
    loading,
    error,
    updateProfile,
    addPortfolioItem,
    addExperience,
    addAchievement,
    refreshProfile: loadProfile,
  };
}
