import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOptimizedImageUrl } from '@/lib/image-loader';
import { heroImageUrl } from '@/lib/hero-image';
import { unlinkRetiredArticles } from '@/lib/article-links';
import { createAdminClient } from '@/lib/supabase/server';
import { absoluteUrl, DEFAULT_OG_PATH, getSiteUrl } from '@/lib/site-url';

export const dynamic = 'force-dynamic';

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function estimateReadingTime(body: string | null): number {
  if (!body) return 5;
  const words = body.replace(/<[^>]*>/g, '').split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const supabase = createAdminClient();
  const { data } = await supabase
    .from('content_objects')
    .select('title, excerpt, seo_meta(title, description, og_image_url)')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (!data) return { title: 'Article Not Found', robots: { index: false, follow: false } };

  const seo = Array.isArray(data.seo_meta) ? data.seo_meta[0] : data.seo_meta;
  const site = await getSiteUrl();
  const socialImage = absoluteUrl(
    seo?.og_image_url ? getOptimizedImageUrl(seo.og_image_url, 1200, 75) : DEFAULT_OG_PATH,
    site
  );

  const title = seo?.title || data.title;
  const description = seo?.description || data.excerpt || '';
  const canonical = `/blog/${slug}`;
  // Set share tags per article so it never inherits the homepage's.
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical },
    openGraph: { type: 'article', title, description, url: `${site}${canonical}`, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = createAdminClient();
  const { data: article } = await supabase
    .from('content_objects')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (!article) notFound();

  const readingTime = estimateReadingTime(article.body);
  const publishedAt = article.published_at || article.created_at;
  const articleTags = (article.semantic_tags || []).slice(0, 4);
  const heroImage = heroImageUrl(article.featured_image_url);

  return (
    <main>
      <section className="pt-32 pb-10 px-6">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-neutral-300 transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Back to journal
          </Link>

          <div className="mt-8 flex flex-wrap gap-3 text-[0.75rem] font-medium text-white/45">
            <span className="rounded-full border border-white/10 px-3 py-1.5 capitalize">
              {article.content_type}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              {formatDate(publishedAt)}
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">
              {readingTime} min read
            </span>
          </div>

          <div className="mt-6 max-w-4xl">
            <h1 className="text-4xl md:text-6xl xl:text-[5.6rem] font-semibold tracking-[-0.07em] text-white leading-[0.96]">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="mt-6 max-w-3xl text-lg md:text-2xl text-neutral-300 leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </div>
        </div>
      </section>

      {heroImage && (
        <section className="px-6 pb-10">
          <div className="max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
              <Image
                src={heroImage}
                alt={article.title}
                width={1792}
                height={1024}
                className="w-full aspect-[21/9] object-cover"
                priority
              />
            </div>
          </div>
        </section>
      )}

      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto grid gap-10 xl:grid-cols-[minmax(0,1fr)_260px]">
          <article className="rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-8 md:px-10 md:py-10">
            {article.body && (
              <div
                className="article-body prose prose-invert prose-lg max-w-none prose-headings:tracking-normal prose-headings:font-semibold prose-p:text-neutral-300 prose-p:leading-8 prose-strong:text-white prose-a:text-white prose-li:text-neutral-300"
                dangerouslySetInnerHTML={{ __html: unlinkRetiredArticles(article.body) }}
              />
            )}
          </article>

          <aside className="space-y-4">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/45 mb-4">
                Article details
              </p>
              <div className="space-y-3 text-sm text-neutral-300">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-white/45">Published</span>
                  <span>{formatDate(publishedAt)}</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-white/45">Reading time</span>
                  <span>{readingTime} min</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white/45">Type</span>
                  <span className="capitalize">{article.content_type}</span>
                </div>
              </div>
            </div>

            {articleTags.length > 0 && (
              <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/45 mb-4">
                  Topics
                </p>
                <div className="flex flex-wrap gap-2">
                  {articleTags.map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[0.72rem] text-white/55"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
