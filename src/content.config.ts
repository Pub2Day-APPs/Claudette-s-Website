import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Moments — a reverse-chronological journal feed. Newest entry is featured.
const moments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/moments' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      // Optional label shown instead of the month/year, e.g. "In Memoriam".
      // `date` still drives the ordering.
      dateLabel: z.string().optional(),
      image: image(),
      // Optional crop focus for the card photo (CSS object-position), e.g.
      // "50% 25%" keeps faces in frame on tall portrait shots.
      imagePosition: z.string().optional(),
      imageAlt: z.string(),
      // Optional caption shown under the article hero photo (falls back to imageAlt).
      caption: z.string().optional(),
      excerpt: z.string(),
      // Pin an entry to the featured slot regardless of date.
      featured: z.boolean().optional().default(false),
    }),
});

// Events — upcoming appearances + past recaps. `eventDate` drives the split.
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      eventDate: z.coerce.date(),
      // Optional human label shown instead of the day/month/year block,
      // e.g. "Fall 2026" or "Date TBD". eventDate still drives sorting.
      dateLabel: z.string().optional(),
      time: z.string().optional(),
      location: z.string(),
      format: z.string().optional(),
      flyer: image(),
      flyerAlt: z.string(),
      excerpt: z.string(),
      rsvpUrl: z.string().url().optional(),
      // Optional manual override; normally derived from eventDate at render time.
      status: z.enum(['upcoming', 'past']).optional(),
    }),
});

export const collections = { moments, events };
