import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string().optional(),
    category: z.string(),           // 'analyzer' | 'canine-feline'
    catNo: z.string().optional(),
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    order: z.number().optional(),
    // key attributes table
    attributes: z.record(z.string()).optional(),
    // FAQ for schema + AIO
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // Clinical context rendered on reagent product pages
    whenToTest: z.string().optional(),
    whyTest: z.string().optional(),
    interpretation: z.string().optional(),
    limitations: z.string().optional(),
    pubDate: z.coerce.date().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    category: z.string().optional(),  // 'blog' | 'core-technology'
    relatedProducts: z.array(z.string()).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

const biomarkers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/biomarkers' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string().optional(),
    species: z.enum(['canine', 'feline', 'both']),
    biomarker: z.string(),
    method: z.string(),
    unit: z.string(),
    category: z.enum(['infectious', 'endocrine', 'inflammatory', 'cardiac', 'pancreatic', 'renal']),
    clinicalContext: z.string(),
    referenceRange: z.string(),
    source: z.string(),
    date: z.string(),
    confidence: z.string(),
    relatedProducts: z.array(z.string()),
    relatedBlogs: z.array(z.string()),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    description: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

const diseases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/diseases' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    species: z.enum(['canine', 'feline']),
    clinicalContext: z.string(),
    biomarkers: z.array(z.string()),
    relatedProducts: z.array(z.string()),
    relatedBlogs: z.array(z.string()),
    source: z.string(),
    date: z.string(),
    confidence: z.string(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

export const collections = { products, blog, biomarkers, pages, diseases };
