import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface SpotlightRotationConfig {
  rotationDay: string; // 'monday', 'tuesday', etc.
  rotationTime: string; // '09:00' UTC
  autoGenerate: boolean;
  categoryBalance: {
    celebrity: number;
    user: number;
  };
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { action } = await req.json()

    switch (action) {
      case 'rotate_spotlight':
        return await rotateSpotlight(supabaseClient)
      case 'generate_new_spotlight':
        return await generateNewSpotlight(supabaseClient)
      case 'schedule_upcoming':
        return await scheduleUpcomingSpotlights(supabaseClient)
      case 'analyze_candidates':
        return await analyzeCandidates(supabaseClient)
      default:
        return new Response(
          JSON.stringify({ error: 'Invalid action' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        )
    }
  } catch (error) {
    console.error('Error in spotlight automation:', error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})

async function rotateSpotlight(supabase: any) {
  try {
    // Deactivate current spotlight
    await supabase
      .from('spotlight_people')
      .update({ is_active: false })
      .eq('is_active', true)

    // Get next scheduled spotlight
    const { data: nextSpotlight, error: fetchError } = await supabase
      .from('spotlight_people')
      .select('*')
      .gte('scheduled_date', new Date().toISOString().split('T')[0])
      .eq('is_active', false)
      .order('scheduled_date', { ascending: true })
      .limit(1)
      .single()

    if (fetchError && fetchError.code !== 'PGRST116') {
      throw fetchError
    }

    if (nextSpotlight) {
      // Activate next spotlight
      await supabase
        .from('spotlight_people')
        .update({ 
          is_active: true,
          activated_at: new Date().toISOString()
        })
        .eq('id', nextSpotlight.id)

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Spotlight rotated successfully',
          newSpotlight: nextSpotlight
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else {
      // No scheduled spotlight, generate one
      const generated = await generateNewSpotlight(supabase)
      return generated
    }
  } catch (error) {
    throw new Error(`Failed to rotate spotlight: ${error.message}`)
  }
}

async function generateNewSpotlight(supabase: any) {
  try {
    // Analyze user activity for potential candidates
    const userCandidates = await analyzeUserCandidates(supabase)
    
    // Get celebrity candidates from industry news (simulated)
    const celebrityCandidates = await getCelebrityCandidates()
    
    // Select candidate based on category balance
    const shouldBeCelebrity = Math.random() > 0.4 // 60% celebrity, 40% user
    const candidates = shouldBeCelebrity ? celebrityCandidates : userCandidates
    
    if (candidates.length === 0) {
      throw new Error('No suitable candidates found')
    }
    
    const selectedCandidate = candidates[Math.floor(Math.random() * candidates.length)]
    
    // Generate AI content for the spotlight
    const spotlightData = await generateSpotlightContent(selectedCandidate)
    
    // Insert new spotlight
    const { data: newSpotlight, error } = await supabase
      .from('spotlight_people')
      .insert([{
        ...spotlightData,
        is_active: true,
        ai_generated: true,
        source: 'ai_curated',
        created_at: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'New spotlight generated and activated',
        spotlight: newSpotlight
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    throw new Error(`Failed to generate new spotlight: ${error.message}`)
  }
}

async function analyzeUserCandidates(supabase: any) {
  try {
    // This would analyze user activity, achievements, and engagement
    // For now, we'll return mock data
    
    const mockUserCandidates = [
      {
        name: 'Sarah Kim',
        role: 'Documentary Filmmaker',
        category: 'user',
        achievements: ['Sundance Selection', 'Regional Emmy Winner'],
        recentWork: 'Climate Change Documentary Series',
        stats: { projects: 12, awards: 3, followers: '25K', yearsActive: 8 }
      },
      {
        name: 'Miguel Rodriguez',
        role: 'Sound Designer',
        category: 'user',
        achievements: ['MPSE Award Winner', 'Featured in Mix Magazine'],
        recentWork: 'Award-winning Horror Film Sound Design',
        stats: { projects: 45, awards: 5, followers: '18K', yearsActive: 12 }
      }
    ]
    
    return mockUserCandidates
  } catch (error) {
    console.error('Error analyzing user candidates:', error)
    return []
  }
}

async function getCelebrityCandidates() {
  // This would integrate with entertainment news APIs
  // For now, return mock data
  
  const mockCelebrityCandidates = [
    {
      name: 'Jordan Peele',
      role: 'Director & Producer',
      category: 'celebrity',
      achievements: ['Oscar Winner', 'DGA Award Winner', 'Horror Innovator'],
      recentWork: 'Nope (2022)',
      stats: { projects: 15, awards: 8, followers: '2.1M', yearsActive: 20 }
    },
    {
      name: 'Lupita Nyong\'o',
      role: 'Actress & Producer',
      category: 'celebrity',
      achievements: ['Oscar Winner', 'SAG Award Winner', 'Advocate'],
      recentWork: 'Black Panther: Wakanda Forever',
      stats: { projects: 22, awards: 6, followers: '8.5M', yearsActive: 12 }
    }
  ]
  
  return mockCelebrityCandidates
}

async function generateSpotlightContent(candidate: any) {
  // AI content generation (simulated)
  const quotes = [
    "Every project is an opportunity to celebrate the power of storytelling and human connection.",
    "When we create from a place of authenticity, magic happens.",
    "The best collaborations happen when talent is celebrated, not just tolerated.",
    "I've learned that breakthrough moments come when we celebrate our unique perspectives.",
    "In this industry, celebrating each other's successes creates a rising tide that lifts everyone up."
  ]
  
  const celebrationReasons = [
    "Demonstrating exceptional creative skills while fostering an inclusive collaborative environment.",
    "Breaking new ground in entertainment and inspiring the next generation of artists.",
    "Using their platform to celebrate diverse voices and create opportunities for underrepresented talent.",
    "Consistently delivering outstanding work while maintaining commitment to authentic storytelling.",
    "Building bridges between creative communities and showing that talent thrives when celebrated."
  ]
  
  const weekOf = getNextWeekRange()
  
  return {
    name: candidate.name,
    role: candidate.role,
    category: candidate.category,
    achievements: candidate.achievements,
    recent_work: candidate.recentWork,
    quote: quotes[Math.floor(Math.random() * quotes.length)],
    celebrating_for: celebrationReasons[Math.floor(Math.random() * celebrationReasons.length)],
    week_of: weekOf,
    stats: candidate.stats,
    verified: true,
    tags: generateTags(candidate),
    image: getRandomImage(),
    cover_image: getRandomCoverImage(),
    scheduled_date: new Date().toISOString().split('T')[0]
  }
}

function generateTags(candidate: any) {
  const baseTags = ['Inspiring', 'Breakthrough', 'Excellence']
  const roleTags = {
    'Director': ['Visionary', 'Storytelling', 'Leadership'],
    'Actor': ['Performance', 'Character', 'Versatility'],
    'Producer': ['Innovation', 'Collaboration', 'Vision'],
    'Filmmaker': ['Independent', 'Creative', 'Authentic'],
    'Sound Designer': ['Technical', 'Artistic', 'Innovation']
  }
  
  const roleKey = Object.keys(roleTags).find(key => candidate.role.includes(key))
  const specificTags = roleKey ? roleTags[roleKey] : ['Creative', 'Professional']
  
  return [...baseTags, ...specificTags].slice(0, 5)
}

function getNextWeekRange() {
  const today = new Date()
  const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
  const weekStart = new Date(nextWeek)
  weekStart.setDate(nextWeek.getDate() - nextWeek.getDay())
  
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 6)
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
  }
  
  return `${formatDate(weekStart)}-${formatDate(weekEnd)}, ${weekStart.getFullYear()}`
}

function getRandomImage() {
  const images = [
    'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3866555/pexels-photo-3866555.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/3831645/pexels-photo-3831645.jpeg?auto=compress&cs=tinysrgb&w=600'
  ]
  return images[Math.floor(Math.random() * images.length)]
}

function getRandomCoverImage() {
  const covers = [
    'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=1200',
    'https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=1200'
  ]
  return covers[Math.floor(Math.random() * covers.length)]
}

async function scheduleUpcomingSpotlights(supabase: any) {
  try {
    const weeksToSchedule = 4
    const spotlights = []
    
    for (let i = 1; i <= weeksToSchedule; i++) {
      const scheduleDate = new Date()
      scheduleDate.setDate(scheduleDate.getDate() + (i * 7))
      
      // Alternate between celebrities and users
      const shouldBeCelebrity = i % 2 === 1
      const candidates = shouldBeCelebrity ? await getCelebrityCandidates() : await analyzeUserCandidates(supabase)
      
      if (candidates.length > 0) {
        const candidate = candidates[Math.floor(Math.random() * candidates.length)]
        const spotlightData = await generateSpotlightContent(candidate)
        
        spotlights.push({
          ...spotlightData,
          scheduled_date: scheduleDate.toISOString().split('T')[0],
          is_active: false,
          ai_generated: true,
          source: 'ai_scheduled'
        })
      }
    }
    
    if (spotlights.length > 0) {
      const { error } = await supabase
        .from('spotlight_people')
        .insert(spotlights)
      
      if (error) throw error
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Scheduled ${spotlights.length} upcoming spotlights`,
        spotlights: spotlights
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    throw new Error(`Failed to schedule spotlights: ${error.message}`)
  }
}

async function analyzeCandidates(supabase: any) {
  try {
    const userCandidates = await analyzeUserCandidates(supabase)
    const celebrityCandidates = await getCelebrityCandidates()
    
    const analysis = {
      userCandidates: userCandidates.length,
      celebrityCandidates: celebrityCandidates.length,
      recommendations: [
        'Consider featuring more independent filmmakers',
        'Highlight achievements in emerging technologies',
        'Showcase international talent',
        'Feature behind-the-scenes professionals'
      ],
      trends: [
        'Sustainable filmmaking practices',
        'AI-assisted creative tools',
        'Diverse storytelling',
        'Remote collaboration'
      ]
    }
    
    return new Response(
      JSON.stringify({ 
        success: true, 
        analysis: analysis
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    throw new Error(`Failed to analyze candidates: ${error.message}`)
  }
}