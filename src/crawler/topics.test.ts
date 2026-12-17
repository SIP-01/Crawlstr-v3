import { describe, expect, test } from 'vitest';
import { deriveSIP01Topics, normalizeSIP01Topics, SIP01_TOPIC_VOCABULARY } from './topics';

describe('SIP-01 topic taxonomy', () => {
  test('normalizes custom tags, removes duplicates and enforces the protocol cap', () => {
    expect(normalizeSIP01Topics([' Nostr ', 'Open Source', 'nostr', 'not/a/tag'])).toEqual([
      'nostr',
      'open-source',
    ]);
    expect(normalizeSIP01Topics(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'])).toHaveLength(8);
  });

  test('offers the canonical shared topic vocabulary', () => {
    expect(SIP01_TOPIC_VOCABULARY).toContain('nostr');
    expect(SIP01_TOPIC_VOCABULARY).toContain('opensource');
    expect(SIP01_TOPIC_VOCABULARY).toContain('selfhosting');
  });

  test('uses the same heading evidence as Indexstr', () => {
    const topics = deriveSIP01Topics({
      title: 'Reference',
      description: '',
      keywords: [],
      headings: ['Open source privacy software', 'Open source privacy tools'],
      url: 'https://example.com/reference',
    });
    expect(topics).toContain('opensource');
    expect(topics).toContain('privacy');
  });

  test('derives deterministic topics from page metadata', () => {
    const input = {
      title: 'Bitcoin privacy tools for Nostr',
      description: 'A guide to open source privacy software.',
      keywords: ['bitcoin', 'nostr', 'privacy', 'open source'],
      url: 'https://example.com/guides/privacy',
    };
    const first = deriveSIP01Topics(input);
    expect(first).toContain('bitcoin');
    expect(first).toContain('nostr');
    expect(first).toContain('privacy');
    expect(first).toContain('opensource');
    expect(deriveSIP01Topics(input)).toEqual(first);
  });
});
