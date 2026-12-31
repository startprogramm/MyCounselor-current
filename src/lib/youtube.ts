export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
}

const CHANNEL_ID = 'UC7eoeyZTu8vfhwicKGUtTuQ';
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

// Linked by ID rather than @handle, because handles can be renamed.
export const YOUTUBE_CHANNEL_URL = `https://www.youtube.com/channel/${CHANNEL_ID}`;

// Shown only when the feed is unavailable, so a YouTube outage can't break the
// build or empty the section.
const FALLBACK_VIDEOS: YouTubeVideo[] = [
  {
    id: 'EcFwSuEOxRk',
    title: "UWC'ga qanday topshirish kerak? Ariza, esse, intervyu",
    publishedAt: '2026-12-29T13:00:30+00:00',
  },
  {
    id: 'UfBTYDLlCj0',
    title:
      "Amerika oromgohiga 100% grant yutgan o'quvchi bilan suhbat | MyCounselor podcast | CampRisingSun",
    publishedAt: '2026-10-30T14:34:32+00:00',
  },
  {
    id: 'a4z8Qaifrb0',
    title: 'Online Portfolio yaratish | Google Sites orqali oson va bepul (2026)',
    publishedAt: '2026-01-29T10:03:18+00:00',
  },
];

function decodeXml(value: string) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

function parseFeed(xml: string): YouTubeVideo[] {
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, entry]) => {
    const id = entry.match(/<yt:videoId>([\w-]+)<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const publishedAt = entry.match(/<published>([^<]+)<\/published>/)?.[1];
    return id && title && publishedAt ? [{ id, title: decodeXml(title), publishedAt }] : [];
  });
}

/** Latest channel uploads, newest first. The feed is public and needs no API key. */
export async function getChannelVideos(limit = 6): Promise<YouTubeVideo[]> {
  try {
    const response = await fetch(FEED_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`YouTube feed returned ${response.status}`);

    const videos = parseFeed(await response.text());
    if (videos.length === 0) throw new Error('YouTube feed contained no videos');
    return videos.slice(0, limit);
  } catch (error) {
    console.error('Failed to load YouTube videos, using fallback list:', error);
    return FALLBACK_VIDEOS.slice(0, limit);
  }
}
