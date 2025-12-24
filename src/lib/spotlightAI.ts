import { supabase, hasSupabaseConfig } from './supabase';

export interface SpotlightPerson {
  id: string;
  name: string;
  role: string;
  image: string;
  coverImage: string;
  achievements: string[];
  recentWork: string;
  quote: string;
  stats: {
    projects: number;
    awards: number;
    followers: string;
    yearsActive: number;
  };
  celebratingFor: string;
  weekOf: string;
  category: 'celebrity' | 'user';
  verified: boolean;
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    imdb?: string;
  };
  tags: string[];
  featuredProject?: {
    title: string;
    type: string;
    image: string;
    description: string;
  };
  isActive: boolean;
  scheduledDate: string;
  aiGenerated: boolean;
  source: 'manual' | 'ai_curated' | 'community_nominated';
}

export interface SpotlightConfig {
  rotationSchedule: 'weekly' | 'biweekly' | 'monthly';
  categoryBalance: {
    celebrity: number; // percentage
    user: number; // percentage
  };
  aiPersonality: {
    tone: 'inspirational' | 'professional' | 'casual';
    focusAreas: string[];
    celebrationStyle: string;
  };
  contentSources: {
    industryNews: boolean;
    socialMedia: boolean;
    userSubmissions: boolean;
    publicDatabases: boolean;
  };
}

// Mock data for when Supabase is not configured
const mockSpotlightPeople: SpotlightPerson[] = [
  {
    id: '1',
    name: 'Zendaya',
    role: 'Actress & Producer',
    image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=600',
    coverImage: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200',
    achievements: [
      'Emmy Award Winner for "Euphoria"',
      'NAACP Image Award Winner',
      'Critics Choice Award Winner',
      'Time 100 Most Influential People'
    ],
    recentWork: 'Dune: Part Two & Challengers',
    quote: "I want to create stories that celebrate authenticity and give voice to underrepresented communities. When talent is celebrated, not just tolerated, magic happens.",
    stats: {
      projects: 25,
      awards: 12,
      followers: '103M',
      yearsActive: 15
    },
    celebratingFor: 'Breaking barriers in Hollywood and using her platform to advocate for positive change while delivering exceptional performances.',
    weekOf: 'December 23-29, 2024',
    category: 'celebrity',
    verified: true,
    socialLinks: {
      instagram: '@zendaya',
      twitter: '@zendaya'
    },
    tags: ['Acting', 'Producing', 'Activism', 'Fashion'],
    featuredProject: {
      title: 'Challengers',
      type: 'Feature Film',
      image: 'https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'A tennis drama that showcases Zendaya\'s range as both actress and producer.'
    },
    isActive: true,
    scheduledDate: '2024-12-23',
    aiGenerated: false,
    source: 'manual'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Independent Filmmaker',
    image: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=600',
    coverImage: 'https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=1200',
    achievements: [
      'Sundance Film Festival Winner',
      'SXSW Audience Award',
      'Independent Spirit Award Nominee',
      'Featured in Variety\'s "10 Directors to Watch"'
    ],
    recentWork: 'The Last Light (2024)',
    quote: "CNTPRODB gave me the platform to connect with collaborators who believed in my vision. Here, independent voices aren't just tolerated - they're celebrated.",
    stats: {
      projects: 8,
      awards: 5,
      followers: '45K',
      yearsActive: 6
    },
    celebratingFor: 'Creating powerful independent films that tackle social issues while building a supportive community for emerging filmmakers.',
    weekOf: 'December 16-22, 2024',
    category: 'user',
    verified: true,
    tags: ['Directing', 'Independent Film', 'Social Impact', 'Mentorship'],
    featuredProject: {
      title: 'The Last Light',
      type: 'Independent Feature',
      image: 'https://images.pexels.com/photos/164938/pexels-photo-164938.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'A powerful drama about resilience that won three festival awards.'
    },
    isActive: false,
    scheduledDate: '2024-12-16',
    aiGenerated: false,
    source: 'manual'
  }
];

export class SpotlightAI {
  private config: SpotlightConfig;

  constructor(config?: Partial<SpotlightConfig>) {
    this.config = {
      rotationSchedule: 'weekly',
      categoryBalance: {
        celebrity: 60,
        user: 40
      },
      aiPersonality: {
        tone: 'inspirational',
        focusAreas: ['breakthrough achievements', 'community impact', 'creative innovation', 'barrier breaking'],
        celebrationStyle: 'authentic and empowering'
      },
      contentSources: {
        industryNews: true,
        socialMedia: true,
        userSubmissions: true,
        publicDatabases: true
      },
      ...config
    };
  }

  // Get current active spotlight
  async getCurrentSpotlight(): Promise<SpotlightPerson | null> {
    try {
      if (!hasSupabaseConfig) {
        return mockSpotlightPeople.find(p => p.isActive) || mockSpotlightPeople[0];
      }

      const { data, error } = await supabase
        .from('spotlight_people')
        .select('*')
        .eq('isActive', true)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data || null;
    } catch (error) {
      console.error('Error fetching current spotlight:', error);
      return mockSpotlightPeople[0];
    }
  }

  // Get upcoming spotlights
  async getUpcomingSpotlights(limit = 5): Promise<SpotlightPerson[]> {
    try {
      if (!hasSupabaseConfig) {
        return mockSpotlightPeople.slice(0, limit);
      }

      const { data, error } = await supabase
        .from('spotlight_people')
        .select('*')
        .gte('scheduledDate', new Date().toISOString())
        .order('scheduledDate', { ascending: true })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching upcoming spotlights:', error);
      return mockSpotlightPeople;
    }
  }

  // AI-powered content generation
  async generateSpotlightContent(person: Partial<SpotlightPerson>): Promise<Partial<SpotlightPerson>> {
    // In a real implementation, this would call OpenAI API
    // For now, we'll simulate AI generation
    
    const aiGeneratedQuote = this.generateInspirationalQuote(person.name || 'Artist', person.role || 'Creative');
    const celebratingFor = this.generateCelebrationReason(person);
    const weekOf = this.getNextAvailableWeek();

    return {
      ...person,
      quote: aiGeneratedQuote,
      celebratingFor,
      weekOf,
      aiGenerated: true,
      source: 'ai_curated'
    };
  }

  // Generate inspirational quotes based on AI personality
  private generateInspirationalQuote(name: string, role: string): string {
    const quotes = [
      `"Every project is an opportunity to celebrate the power of storytelling and human connection. I'm grateful to work in an industry where creativity is truly celebrated."`,
      `"When we create from a place of authenticity, magic happens. I believe in building spaces where every voice is not just heard, but celebrated."`,
      `"The best collaborations happen when talent is celebrated, not just tolerated. That's the energy I bring to every project."`,
      `"I've learned that breakthrough moments come when we celebrate our unique perspectives and use them to tell stories that matter."`,
      `"In this industry, I've found that celebrating each other's successes creates a rising tide that lifts everyone up."`
    ];
    
    return quotes[Math.floor(Math.random() * quotes.length)];
  }

  // Generate celebration reasons
  private generateCelebrationReason(person: Partial<SpotlightPerson>): string {
    const reasons = [
      `Demonstrating exceptional ${person.role?.toLowerCase()} skills while fostering an inclusive and collaborative creative environment.`,
      `Breaking new ground in ${person.category === 'celebrity' ? 'mainstream entertainment' : 'independent creative work'} and inspiring the next generation of artists.`,
      `Using their platform to celebrate diverse voices and create opportunities for underrepresented talent in the industry.`,
      `Consistently delivering outstanding work while maintaining a commitment to celebrating creativity and authentic storytelling.`,
      `Building bridges between different creative communities and showing that talent thrives when it's celebrated, not just tolerated.`
    ];
    
    return reasons[Math.floor(Math.random() * reasons.length)];
  }

  // Get next available week for scheduling
  private getNextAvailableWeek(): string {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const weekStart = new Date(nextWeek);
    weekStart.setDate(nextWeek.getDate() - nextWeek.getDay()); // Start of week (Sunday)
    
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6); // End of week (Saturday)
    
    const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    };
    
    return `${formatDate(weekStart)}-${formatDate(weekEnd)}, ${weekStart.getFullYear()}`;
  }

  // Automated weekly rotation
  async rotateSpotlight(): Promise<boolean> {
    try {
      if (!hasSupabaseConfig) {
        console.log('Spotlight rotation simulated (no Supabase config)');
        return true;
      }

      // Deactivate current spotlight
      await supabase
        .from('spotlight_people')
        .update({ isActive: false })
        .eq('isActive', true);

      // Get next scheduled spotlight
      const { data: nextSpotlight, error } = await supabase
        .from('spotlight_people')
        .select('*')
        .gte('scheduledDate', new Date().toISOString())
        .order('scheduledDate', { ascending: true })
        .limit(1)
        .single();

      if (error || !nextSpotlight) {
        // Generate new spotlight if none scheduled
        await this.generateNewSpotlight();
        return true;
      }

      // Activate next spotlight
      await supabase
        .from('spotlight_people')
        .update({ isActive: true })
        .eq('id', nextSpotlight.id);

      return true;
    } catch (error) {
      console.error('Error rotating spotlight:', error);
      return false;
    }
  }

  // Generate new spotlight from various sources
  async generateNewSpotlight(): Promise<SpotlightPerson | null> {
    try {
      // In a real implementation, this would:
      // 1. Scan industry news for trending people
      // 2. Check user nominations
      // 3. Analyze platform activity for standout users
      // 4. Use AI to generate compelling content
      
      // For demo, we'll create a simulated new spotlight
      const newSpotlight: Partial<SpotlightPerson> = {
        name: 'AI Generated Spotlight',
        role: 'Emerging Talent',
        category: Math.random() > 0.6 ? 'celebrity' : 'user',
        verified: true,
        tags: ['Innovation', 'Breakthrough', 'Inspiring'],
        scheduledDate: new Date().toISOString()
      };

      const generatedContent = await this.generateSpotlightContent(newSpotlight);
      
      if (!hasSupabaseConfig) {
        console.log('New spotlight generated:', generatedContent);
        return generatedContent as SpotlightPerson;
      }

      const { data, error } = await supabase
        .from('spotlight_people')
        .insert([generatedContent])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error generating new spotlight:', error);
      return null;
    }
  }

  // Analyze user activity for potential spotlights
  async analyzeUserActivity(): Promise<SpotlightPerson[]> {
    try {
      if (!hasSupabaseConfig) {
        return mockSpotlightPeople.filter(p => p.category === 'user');
      }

      // This would analyze:
      // - Job application success rates
      // - Project completions
      // - Community engagement
      // - Peer reviews and ratings
      // - Portfolio updates and achievements
      
      const { data, error } = await supabase
        .rpc('analyze_user_spotlight_candidates');

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error analyzing user activity:', error);
      return [];
    }
  }

  // Monitor industry news for celebrity spotlights
  async monitorIndustryNews(): Promise<SpotlightPerson[]> {
    try {
      // This would integrate with:
      // - Entertainment news APIs
      // - Social media monitoring
      // - Award show results
      // - Film festival announcements
      // - Industry achievement databases
      
      const candidates: SpotlightPerson[] = [];
      
      // Simulate finding trending celebrities
      const trendingTopics = [
        'award winner',
        'breakthrough performance',
        'directorial debut',
        'social impact initiative',
        'industry innovation'
      ];
      
      // In real implementation, this would fetch from news APIs
      console.log('Monitoring industry news for:', trendingTopics);
      
      return candidates;
    } catch (error) {
      console.error('Error monitoring industry news:', error);
      return [];
    }
  }

  // Schedule future spotlights
  async scheduleUpcomingSpotlights(weeks: number = 4): Promise<boolean> {
    try {
      const userCandidates = await this.analyzeUserActivity();
      const celebrityCandidates = await this.monitorIndustryNews();
      
      const allCandidates = [...userCandidates, ...celebrityCandidates];
      const scheduledSpotlights: Partial<SpotlightPerson>[] = [];
      
      for (let i = 0; i < weeks; i++) {
        const weekDate = new Date();
        weekDate.setDate(weekDate.getDate() + (i + 1) * 7);
        
        // Balance categories according to config
        const shouldBeCelebrity = Math.random() * 100 < this.config.categoryBalance.celebrity;
        const categoryFilter = shouldBeCelebrity ? 'celebrity' : 'user';
        
        const candidates = allCandidates.filter(c => c.category === categoryFilter);
        const selectedCandidate = candidates[Math.floor(Math.random() * candidates.length)];
        
        if (selectedCandidate) {
          const generatedContent = await this.generateSpotlightContent({
            ...selectedCandidate,
            scheduledDate: weekDate.toISOString(),
            isActive: false
          });
          
          scheduledSpotlights.push(generatedContent);
        }
      }
      
      if (!hasSupabaseConfig) {
        console.log('Scheduled spotlights:', scheduledSpotlights);
        return true;
      }

      const { error } = await supabase
        .from('spotlight_people')
        .insert(scheduledSpotlights);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Error scheduling spotlights:', error);
      return false;
    }
  }

  // Update AI configuration
  updateConfig(newConfig: Partial<SpotlightConfig>): void {
    this.config = { ...this.config, ...newConfig };
  }

  // Get AI insights and recommendations
  async getAIInsights(): Promise<{
    recommendations: string[];
    trends: string[];
    upcomingOpportunities: string[];
  }> {
    return {
      recommendations: [
        'Consider featuring more independent filmmakers to balance celebrity spotlights',
        'Highlight achievements in emerging technologies like VR/AR filmmaking',
        'Showcase international talent to expand global representation',
        'Feature behind-the-scenes professionals who rarely get recognition'
      ],
      trends: [
        'Sustainable filmmaking practices gaining momentum',
        'AI-assisted creative tools becoming mainstream',
        'Diverse storytelling reaching wider audiences',
        'Remote collaboration changing production workflows'
      ],
      upcomingOpportunities: [
        'Sundance Film Festival winners (January)',
        'Oscar nominees announcement (February)',
        'SXSW breakthrough artists (March)',
        'Cannes Film Festival selections (April)'
      ]
    };
  }
}

// Export singleton instance
export const spotlightAI = new SpotlightAI();

// Utility functions for manual management
export async function activateSpotlight(spotlightId: string): Promise<boolean> {
  try {
    if (!hasSupabaseConfig) {
      console.log(`Spotlight ${spotlightId} activated (simulated)`);
      return true;
    }

    // Deactivate all current spotlights
    await supabase
      .from('spotlight_people')
      .update({ isActive: false })
      .eq('isActive', true);

    // Activate selected spotlight
    const { error } = await supabase
      .from('spotlight_people')
      .update({ isActive: true })
      .eq('id', spotlightId);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error activating spotlight:', error);
    return false;
  }
}

export async function submitSpotlightNomination(nomination: {
  name: string;
  role: string;
  reason: string;
  submitterEmail: string;
  evidence?: string[];
}): Promise<boolean> {
  try {
    if (!hasSupabaseConfig) {
      console.log('Nomination submitted:', nomination);
      return true;
    }

    const { error } = await supabase
      .from('spotlight_nominations')
      .insert([{
        ...nomination,
        status: 'pending',
        submittedAt: new Date().toISOString()
      }]);

    if (error) throw error;
    return true;
  } catch (error) {
    console.error('Error submitting nomination:', error);
    return false;
  }
}