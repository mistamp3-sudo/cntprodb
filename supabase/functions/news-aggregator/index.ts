import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface RSSItem {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  author?: string;
  category?: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data: sources, error: sourcesError } = await supabaseClient
      .from("news_sources")
      .select("*")
      .eq("is_active", true);

    if (sourcesError) throw sourcesError;

    const newArticles = [];

    for (const source of sources || []) {
      if (!source.rss_url) continue;

      try {
        console.log(`Fetching from ${source.name}: ${source.rss_url}`);

        const response = await fetch(source.rss_url);
        const rssText = await response.text();

        const items = parseRSS(rssText);

        for (const item of items.slice(0, 5)) {
          const { data: existing } = await supabaseClient
            .from("news_articles")
            .select("id")
            .eq("source_url", item.link)
            .maybeSingle();

          if (existing) continue;

          const category = categorizeArticle(item.title, item.description);
          const aiSummary = generateSummary(item.description);
          const imageUrl = extractImageFromDescription(item.description) ||
            getPlaceholderImageForSource(source.name);

          const article = {
            title: item.title,
            excerpt: item.description.substring(0, 300) + "...",
            source_url: item.link,
            source_name: source.name,
            author: item.author,
            category: category,
            image_url: imageUrl,
            published_at: new Date(item.pubDate).toISOString(),
            ai_summary: aiSummary,
            source_id: source.id,
            tags: extractTags(item.title, item.description),
            status: "published",
          };

          newArticles.push(article);
        }

        await supabaseClient
          .from("news_sources")
          .update({ last_fetched_at: new Date().toISOString() })
          .eq("id", source.id);
      } catch (error) {
        console.error(`Error fetching from ${source.name}:`, error);
        continue;
      }
    }

    if (newArticles.length > 0) {
      const { error: insertError } = await supabaseClient
        .from("news_articles")
        .insert(newArticles);

      if (insertError) throw insertError;
    }

    return new Response(
      JSON.stringify({
        success: true,
        articlesAdded: newArticles.length,
        message: `Successfully processed ${newArticles.length} new articles`,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error) {
    console.error("Error in news aggregator:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});

function parseRSS(rssText: string): RSSItem[] {
  const items: RSSItem[] = [];

  const itemRegex = /<item>(.*?)<\/item>/gs;
  const matches = rssText.match(itemRegex);

  if (!matches) return items;

  for (const match of matches.slice(0, 10)) {
    const title = extractXMLContent(match, "title");
    const link = extractXMLContent(match, "link");
    let description = extractXMLContent(match, "description");
    const content = extractXMLContent(match, "content:encoded");
    if (content) description = description || content;

    const pubDate = extractXMLContent(match, "pubDate");
    const author = extractXMLContent(match, "author") ||
      extractXMLContent(match, "dc:creator");

    if (title && link && description && pubDate) {
      items.push({
        title: cleanText(title),
        link: link.trim(),
        description: description,
        pubDate: pubDate.trim(),
        author: author ? cleanText(author) : undefined,
      });
    }
  }

  return items;
}

function extractXMLContent(xml: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>(.*?)<\/${tag}>`, "is");
  const match = xml.match(regex);
  return match ? match[1] : "";
}

function cleanText(text: string): string {
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/&[^;]+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function categorizeArticle(title: string, description: string): string {
  const text = (title + " " + description).toLowerCase();

  if (
    text.includes("festival") || text.includes("cannes") ||
    text.includes("sundance") || text.includes("toronto")
  ) {
    return "festivals";
  }
  if (
    text.includes("award") || text.includes("oscar") ||
    text.includes("emmy") || text.includes("golden globe")
  ) {
    return "awards";
  }
  if (
    text.includes("technology") || text.includes("ai") || text.includes("vr") ||
    text.includes("streaming")
  ) {
    return "technology";
  }
  if (
    text.includes("business") || text.includes("deal") ||
    text.includes("investment") || text.includes("merger")
  ) {
    return "business";
  }
  if (
    text.includes("breaking") || text.includes("urgent") ||
    text.includes("just in")
  ) {
    return "breaking";
  }

  return "industry";
}

function generateSummary(description: string): string {
  const sentences = description.split(/[.!?]+/).filter((s) =>
    s.trim().length > 20
  );
  return sentences.slice(0, 2).join(". ").trim() + ".";
}

function extractImageFromDescription(description: string): string | null {
  const imgRegex = /<img[^>]+src=["']([^"']+)["']/i;
  const match = description.match(imgRegex);
  if (match) return match[1];

  const urlRegex = /(https?:\/\/[^\s<>"]+\.(?:jpg|jpeg|png|gif|webp))/i;
  const urlMatch = description.match(urlRegex);
  if (urlMatch) return urlMatch[1];

  const mediaThumbnailRegex = /<media:thumbnail[^>]+url=["']([^"']+)["']/i;
  const mediaMatch = description.match(mediaThumbnailRegex);
  if (mediaMatch) return mediaMatch[1];

  return null;
}

function getPlaceholderImageForSource(sourceName: string): string {
  const placeholders: Record<string, string> = {
    "Variety": "https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=800",
    "Deadline": "https://images.pexels.com/photos/66134/pexels-photo-66134.jpeg?auto=compress&cs=tinysrgb&w=800",
    "The Hollywood Reporter": "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800",
    "IndieWire": "https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=800",
    "Entertainment Weekly": "https://images.pexels.com/photos/7991456/pexels-photo-7991456.jpeg?auto=compress&cs=tinysrgb&w=800"
  };

  return placeholders[sourceName] || "https://images.pexels.com/photos/7991388/pexels-photo-7991388.jpeg?auto=compress&cs=tinysrgb&w=800";
}

function extractTags(title: string, description: string): string[] {
  const text = (title + " " + description).toLowerCase();
  const tags: string[] = [];

  const keywords = [
    "film",
    "movie",
    "cinema",
    "director",
    "actor",
    "actress",
    "producer",
    "streaming",
    "netflix",
    "disney",
    "hbo",
    "amazon",
    "apple",
    "hollywood",
    "independent",
    "documentary",
    "animation",
    "festival",
    "awards",
    "oscar",
    "emmy",
    "cannes",
    "sundance",
  ];

  for (const keyword of keywords) {
    if (text.includes(keyword)) {
      tags.push(keyword);
    }
  }

  return tags.slice(0, 5);
}
