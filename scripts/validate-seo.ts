import { SEO_PAGES } from "../src/data/seo-pages";

const MIN_WORDS = 260;
const MIN_SECTIONS = 3;
const MIN_FAQS = 4;
const MIN_RELATED = 2;

const errors: string[] = [];
const seenPaths = new Set<string>();
const seenTitles = new Set<string>();
const seenH1s = new Set<string>();

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

for (const page of SEO_PAGES) {
  const id = page.path;

  if (!page.path.startsWith("/") || page.path.endsWith("/")) {
    errors.push(`[${id}] path must start with '/' and not end with '/'`);
  }
  if (seenPaths.has(page.path)) errors.push(`[${id}] duplicate path`);
  seenPaths.add(page.path);

  const normTitle = page.title.trim().toLowerCase();
  if (seenTitles.has(normTitle)) errors.push(`[${id}] duplicate title: ${page.title}`);
  seenTitles.add(normTitle);

  const normH1 = page.h1.trim().toLowerCase();
  if (seenH1s.has(normH1)) errors.push(`[${id}] duplicate H1: ${page.h1}`);
  seenH1s.add(normH1);

  if (page.title.length < 25 || page.title.length > 70) {
    errors.push(`[${id}] title length (${page.title.length}) should be 25-70 chars`);
  }
  if (page.description.length < 90 || page.description.length > 165) {
    errors.push(`[${id}] meta description (${page.description.length}) should be 90-165 chars`);
  }

  const parsedDate = Date.parse(page.updatedAt);
  if (!/^\d{4}-\d{2}-\d{2}T/.test(page.updatedAt) || Number.isNaN(parsedDate)) {
    errors.push(`[${id}] updatedAt must be strict ISO-8601 (e.g. 2027-01-02T00:00:00.000Z)`);
  }

  if (page.sections.length < MIN_SECTIONS) {
    errors.push(`[${id}] needs at least ${MIN_SECTIONS} unique sections`);
  }
  if (page.faqs.length < MIN_FAQS) {
    errors.push(`[${id}] needs at least ${MIN_FAQS} FAQs`);
  }
  if (page.related.length < MIN_RELATED) {
    errors.push(`[${id}] needs at least ${MIN_RELATED} internal links`);
  }

  const allText = [
    page.h1,
    page.intro,
    ...page.sections.flatMap((section) => [section.heading, section.body, ...(section.bullets ?? [])]),
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
  ].join(" ");

  const words = countWords(allText);
  if (words < MIN_WORDS) {
    errors.push(`[${id}] too thin (${words} words; minimum ${MIN_WORDS})`);
  }
}

if (errors.length > 0) {
  console.error("SEO Quality Gate FAILED:\n" + errors.map((error) => ` - ${error}`).join("\n"));
  process.exit(1);
}

console.log(`SEO Quality Gate PASSED for ${SEO_PAGES.length} programmatic pages.`);
