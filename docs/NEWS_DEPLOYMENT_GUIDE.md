# News Aggregation - Deployment Ready

Your news aggregation system is now fully set up and ready to go live!

## What's Been Set Up

### 1. Database Tables ✅
- `news_sources` - Contains 5 major entertainment news sources (Variety, Deadline, THR, IndieWire, EW)
- `news_categories` - 6 categories (Breaking, Industry, Awards, Festivals, Technology, People)
- `news_articles` - Stores all fetched articles with full metadata

### 2. Edge Function ✅
- `news-aggregator` function is deployed and ready
- Fetches RSS feeds from all active sources
- Automatically categorizes articles
- Generates AI summaries
- Prevents duplicate articles
- URL: `YOUR_SUPABASE_URL/functions/v1/news-aggregator`

### 3. Frontend Integration ✅
- News page displays articles from database
- Category filtering
- Search functionality
- Trending articles algorithm
- View count tracking

## Automatic Daily Updates

You have **3 options** to automatically fetch news every day:

### Option 1: GitHub Actions (Recommended - FREE)

The workflow file is already created at `.github/workflows/news-aggregator.yml`

**Setup Steps:**
1. Go to your GitHub repository
2. Click on **Settings** → **Secrets and variables** → **Actions**
3. Add two secrets:
   - `SUPABASE_URL` = Your Supabase project URL
   - `SUPABASE_ANON_KEY` = Your Supabase anon key
4. The workflow will automatically run every 4 hours

**To manually trigger:**
- Go to **Actions** tab in GitHub
- Click on "News Aggregator" workflow
- Click "Run workflow"

### Option 2: Vercel Cron Jobs (If deployed on Vercel)

Add to your `vercel.json`:
```json
{
  "crons": [{
    "path": "/api/trigger-news",
    "schedule": "0 */4 * * *"
  }]
}
```

Then create `api/trigger-news.js`:
```javascript
export default async function handler(req, res) {
  const response = await fetch(
    `${process.env.VITE_SUPABASE_URL}/functions/v1/news-aggregator`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  const data = await response.json();
  res.json(data);
}
```

### Option 3: External Cron Service (cron-job.org)

1. Go to [cron-job.org](https://cron-job.org) and create free account
2. Create new cron job:
   - URL: `YOUR_SUPABASE_URL/functions/v1/news-aggregator`
   - Schedule: Every 4 hours
   - Method: POST
   - Headers: `Authorization: Bearer YOUR_ANON_KEY`

## Manual Testing

You can manually trigger the news aggregator anytime:

```bash
curl -X POST "YOUR_SUPABASE_URL/functions/v1/news-aggregator" \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json"
```

## What Happens When It Runs

1. Fetches latest articles from all 5 news sources
2. Checks for duplicates (skips existing URLs)
3. Categorizes each article automatically
4. Extracts images and metadata
5. Saves to database
6. Updates source last_fetched_at timestamp

## Monitoring

Check your Supabase logs to monitor:
- Function execution success/failures
- Number of articles fetched
- Any errors from RSS feeds

## Adding More News Sources

To add more sources, insert into `news_sources` table:

```sql
INSERT INTO news_sources (name, rss_url, website_url, is_active, category)
VALUES ('Source Name', 'https://example.com/feed', 'https://example.com', true, 'industry');
```

## Customization

### Change Fetch Frequency
Edit the cron schedule in `.github/workflows/news-aggregator.yml`:
- Every 2 hours: `0 */2 * * *`
- Every 6 hours: `0 */6 * * *`
- Daily at 9am: `0 9 * * *`

### Modify Categories
Update the categorization logic in the edge function's `categorizeArticle` function.

## Cost Estimate

- **GitHub Actions**: FREE (2000 minutes/month included)
- **Supabase Edge Functions**: FREE (500K invocations/month)
- **Database Storage**: Minimal (text data is small)

Running every 4 hours = ~180 invocations/month (well within free tier)

## Next Steps

1. Push your code to GitHub
2. Set up the GitHub secrets (Option 1)
3. Wait for first automated run, or trigger manually
4. Check your News page to see live articles!

Your news system is production-ready and will keep your site fresh with daily entertainment industry news! 🎬
