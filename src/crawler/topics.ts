/**
 * Shared SIP-01 topic vocabulary for Crawlstr imports and observations.
 *
 * The IDs intentionally match Indexstr's deterministic classifier so list
 * topics remain interoperable across scouts, indexers and search clients.
 */

const TOPIC_LEXICON: ReadonlyArray<[string, string[]]> = [
  ['bitcoin', ['bitcoin', 'btc', 'satoshi', 'sats']],
  ['lightning', ['lightning network', 'lightning', 'lnurl', 'bolt11']],
  ['nostr', ['nostr', 'npub', 'nsec', 'relay', 'zap', 'zaps']],
  ['cryptocurrency', ['cryptocurrency', 'crypto', 'altcoin', 'monero', 'ethereum']],
  ['privacy', ['privacy', 'private', 'anonymity', 'anonymous', 'surveillance']],
  ['censorship', ['censorship', 'censorship-resistant', 'free speech', 'censored']],
  ['cryptography', ['cryptography', 'encryption', 'pgp', 'cipher', 'hash']],
  ['tor', ['tor', 'onion', 'darknet', 'dark web']],
  ['vpn', ['vpn', 'wireguard', 'openvpn']],
  ['programming', ['programming', 'coding', 'software development', 'developer', 'dev']],
  ['javascript', ['javascript', 'js', 'ecmascript', 'node.js', 'nodejs']],
  ['typescript', ['typescript', 'ts']],
  ['python', ['python', 'python3', 'django', 'flask']],
  ['rust', ['rust', 'rustlang', 'cargo']],
  ['go', ['golang', 'go lang']],
  ['webdev', ['web development', 'webdev', 'html', 'css', 'frontend', 'front-end', 'react', 'svelte', 'vue']],
  ['opensource', ['open source', 'opensource', 'foss', 'free software', 'libre']],
  ['linux', ['linux', 'gnu', 'ubuntu', 'debian', 'arch linux', 'kernel']],
  ['selfhosting', ['self-hosted', 'selfhosted', 'self-hosting', 'homelab', 'home server']],
  ['ai', ['artificial intelligence', 'ai', 'llm', 'large language model', 'chatgpt', 'machine learning', 'ml', 'neural network', 'deep learning']],
  ['security', ['cybersecurity', 'infosec', 'vulnerability', 'exploit', 'malware', 'security']],
  ['databases', ['database', 'sql', 'sqlite', 'postgres', 'mysql', 'nosql']],
  ['devops', ['devops', 'docker', 'kubernetes', 'ci/cd', 'deployment', 'self-host']],
  ['hardware', ['hardware', 'cpu', 'gpu', 'raspberry pi', 'arduino', 'microcontroller']],
  ['3d-printing', ['3d printing', '3d-printing', '3d print', 'reprap']],
  ['electronics', ['electronics', 'circuit', 'pcb', 'soldering']],
  ['science', ['science', 'scientific', 'research', 'study', 'paper', 'journal']],
  ['space', ['space', 'nasa', 'astronomy', 'rocket', 'mars', 'spacex']],
  ['physics', ['physics', 'quantum', 'relativity']],
  ['mathematics', ['mathematics', 'math', 'algebra', 'calculus', 'statistics']],
  ['biology', ['biology', 'genetics', 'evolution', 'species']],
  ['climate', ['climate', 'global warming', 'carbon', 'renewable']],
  ['education', ['education', 'learning', 'tutorial', 'course', 'university', 'school']],
  ['history', ['history', 'historical', 'ancient', 'medieval']],
  ['philosophy', ['philosophy', 'ethics', 'stoicism', 'existentialism']],
  ['books', ['books', 'book', 'reading', 'novel', 'literature', 'library', 'ebook', 'audiobook']],
  ['writing', ['writing', 'writer', 'blogging', 'fiction', 'poetry']],
  ['gaming', ['gaming', 'video game', 'videogame', 'gamer', 'esports', 'speedrun']],
  ['retro-gaming', ['retro gaming', 'retrogaming', 'emulation', 'emulator', 'rom', 'dos game', 'arcade']],
  ['music', ['music', 'album', 'song', 'band', 'artist', 'spotify', 'vinyl', 'concert']],
  ['movies', ['movie', 'film', 'cinema', 'documentary', 'imdb']],
  ['tv', ['tv show', 'series', 'episode', 'streaming', 'netflix']],
  ['memes', ['meme', 'memes', 'shitpost', 'funny', 'humor', 'comedy']],
  ['anime', ['anime', 'manga', 'otaku']],
  ['art', ['art', 'artist', 'illustration', 'painting', 'digital art']],
  ['photography', ['photography', 'photo', 'camera', 'lens']],
  ['design', ['design', 'ui', 'ux', 'typography', 'graphic design']],
  ['news', ['news', 'breaking', 'headlines', 'journalism', 'press']],
  ['politics', ['politics', 'political', 'election', 'government', 'policy']],
  ['finance', ['finance', 'investing', 'stocks', 'trading', 'markets', 'portfolio']],
  ['economics', ['economics', 'economy', 'inflation', 'recession']],
  ['health', ['health', 'medical', 'medicine', 'fitness', 'nutrition', 'mental health']],
  ['food', ['food', 'recipe', 'cooking', 'cuisine', 'restaurant']],
  ['travel', ['travel', 'tourism', 'backpacking', 'destination']],
  ['sports', ['sports', 'football', 'soccer', 'basketball', 'tennis', 'olympics']],
  ['cars', ['cars', 'automotive', 'ev', 'electric vehicle', 'tesla']],
  ['gardening', ['gardening', 'garden', 'plants', 'permaculture']],
  ['diy', ['diy', 'maker', 'woodworking', 'crafts', 'hacks']],
  ['religion', ['religion', 'christianity', 'islam', 'buddhism', 'theology']],
];

export const SIP01_TOPIC_VOCABULARY: readonly string[] = TOPIC_LEXICON.map(([topic]) => topic);
const TOPIC_RE = /^[a-z0-9][a-z0-9-]{0,99}$/;
const SCORE_THRESHOLD = 3;
const MAX_TOPICS = 8;

/** Normalize arbitrary topic inputs to unique SIP-01 §6 tag values. */
export function normalizeSIP01Topics(values: readonly string[]): string[] {
  const topics: string[] = [];
  for (const value of values) {
    const topic = value.toLowerCase().trim().replace(/\s+/g, '-');
    if (!TOPIC_RE.test(topic) || topics.includes(topic)) continue;
    topics.push(topic);
    if (topics.length === MAX_TOPICS) break;
  }
  return topics;
}

function countMentions(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let from = 0;
  const normalizedNeedle = needle.toLowerCase();
  for (;;) {
    const at = haystack.indexOf(normalizedNeedle, from);
    if (at === -1) break;
    const before = at === 0 ? ' ' : haystack[at - 1];
    const after = haystack[at + normalizedNeedle.length] ?? ' ';
    if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) count++;
    from = at + normalizedNeedle.length;
  }
  return count;
}

export interface TopicEvidence {
  title?: string;
  description?: string;
  keywords?: string[];
  headings?: string[];
  url: string;
}

/** Deterministically derive canonical topics from first-party page metadata. */
export function deriveSIP01Topics(input: TopicEvidence): string[] {
  const title = (input.title ?? '').toLowerCase();
  const description = (input.description ?? '').toLowerCase();
  const keywords = (input.keywords ?? []).join(' ').toLowerCase();
  const headings = (input.headings ?? []).join(' ').toLowerCase();
  let path = '';
  try {
    path = new URL(input.url).pathname.toLowerCase().replace(/[-_/+.]/g, ' ');
  } catch {
    // Invalid URLs are rejected by the crawler admission gate.
  }

  const hits: Array<{ topic: string; score: number }> = [];
  for (const [topic, aliases] of TOPIC_LEXICON) {
    let score = 0;
    for (const alias of aliases) {
      const keywordHits = countMentions(keywords, alias);
      const titleHits = countMentions(title, alias);
      const headingHits = countMentions(headings, alias);
      const descriptionHits = countMentions(description, alias);
      const pathHits = countMentions(path, alias);
      score += keywordHits * 3
        + Math.min(titleHits, 2) * 3
        + Math.min(headingHits, 2) * 2
        + Math.min(descriptionHits, 2) * 2
        + pathHits;
    }
    if (score >= SCORE_THRESHOLD) hits.push({ topic, score });
  }

  return hits
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_TOPICS)
    .map(({ topic }) => topic);
}
