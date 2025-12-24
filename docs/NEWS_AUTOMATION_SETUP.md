# CNTPRO News Automation Setup Guide

## Overview
This guide will help you set up automated news aggregation for CNTPRODB using various tools and services.

## Database Setup ✅
The database schema has been created with:
- `news_articles` table for storing articles
- `news_sources` table for managing RSS sources
- `news_categories` table for article categorization
- Proper indexes and RLS policies

## Option 1: Supabase Edge Function (Recommended)
The edge function `news-aggregator` has been created and will:
- Fetch RSS feeds from entertainment news sources
- Parse and categorize articles
- Store new articles in the database
- Avoid duplicates

### To Deploy and Schedule:
1. The edge function is ready in `/supabase/functions/news-aggregator/`
2. Set up a cron job to call it every 2-4 hours:
   ```bash
   # Add to your server's crontab
   0 */4 * * * curl -X POST "YOUR_SUPABASE_URL/functions/v1/news-aggregator" -H "Authorization: Bearer YOUR_ANON_KEY"
   ```

## Option 2: Make.com Automation
### Setup Steps:
1. **Create Make.com Account**: Sign up at make.com
2. **Create New Scenario**
3. **Add RSS Module**: 
   - Add "RSS > Watch RSS feed items"
   - Configure with entertainment news RSS feeds:
     - `https://variety.com/feed/`
     - `https://deadline.com/feed/`
     - `https://www.hollywoodreporter.com/feed/`
4. **Add OpenAI Module** (optional):
   - For content summarization and categorization
5. **Add HTTP Module**:
   - POST to your Supabase REST API
   - Endpoint: `YOUR_SUPABASE_URL/rest/v1/news_articles`
   - Headers: `Authorization: Bearer YOUR_SERVICE_ROLE_KEY`
6. **Schedule**: Set to run every 2-4 hours

### Make.com Scenario Template:
```
RSS Feed → Filter (new items) → OpenAI (categorize) → HTTP (POST to Supabase)
```

## Option 3: Zapier Automation
### Setup Steps:
1. **Create Zapier Account**
2. **Create New Zap**
3. **Trigger**: RSS by Zapier - New Item in Feed
4. **Action**: Webhooks by Zapier - POST
   - URL: `YOUR_SUPABASE_URL/rest/v1/news_articles`
   - Headers: `Authorization: Bearer YOUR_SERVICE_ROLE_KEY`
   - Data: Map RSS fields to your database schema

## RSS Feeds to Use
```
Variety: https://variety.com/feed/
Deadline: https://deadline.com/feed/
Hollywood Reporter: https://www.hollywoodreporter.com/feed/
Entertainment Weekly: https://ew.com/feed/
IndieWire: https://www.indiewire.com/feed/
Screen Rant: https://screenrant.com/feed/
The Wrap: https://www.thewrap.com/feed/
```

## Content Processing
### AI Categorization
Use OpenAI API to categorize articles:
```javascript
const categories = {
  'breaking': ['breaking', 'urgent', 'just in'],
  'industry': ['business', 'deal', 'merger', 'acquisition'],
  'festivals': ['festival', 'cannes', 'sundance', 'toronto'],
  'awards': ['oscar', 'emmy', 'golden globe', 'award'],
  'technology': ['streaming', 'ai', 'vr', 'technology'],
  'people': ['celebrity', 'interview', 'personal']
}
```

### Content Filtering
- Filter out duplicate articles by URL
- Check for entertainment industry relevance
- Ensure content quality and length

## Legal Compliance
### Important Guidelines:
1. **Use RSS Feeds**: These are publicly available
2. **Extract Excerpts Only**: First 200-300 characters
3. **Always Link Back**: Include original article URL
4. **Proper Attribution**: Credit original source
5. **Respect Rate Limits**: Don't overwhelm source servers
6. **Fair Use**: Educational/informational purpose

### Sample Article Structure:
```json
{
  "title": "Original headline",
  "excerpt": "First 200 characters...",
  "source_url": "https://original-article-url",
  "source_name": "Variety",
  "ai_summary": "AI-generated summary for context",
  "category": "industry",
  "tags": ["film", "business", "streaming"]
}
```

## Testing
1. **Manual Test**: Call the edge function manually
2. **Check Database**: Verify articles are being stored
3. **Monitor Logs**: Check for errors in Supabase logs
4. **Rate Limiting**: Ensure you're not being blocked

## Monitoring
- Set up alerts for failed fetches
- Monitor database growth
- Track article engagement
- Check for duplicate content

## Next Steps
1. Choose your preferred automation method
2. Set up the automation workflow
3. Test with a few sources first
4. Gradually add more RSS feeds
5. Monitor and optimize

Would you like me to help you implement any specific option or need clarification on any part?