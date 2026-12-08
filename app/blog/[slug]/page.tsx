import Image from "next/image";
import { ChevronDown, List, UserRound } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import fallbackPosts from "@/lib/posts-fallback.json";
import { getMediaUrl, getPostCategories, stripHtml, formatDate, getPostBySlug, getPosts, type WPPost } from "@/lib/wordpress";
import AccordionInitializer from "./AccordionInitializer";
import "../wp-blocks.css";

export const revalidate = 600;

export async function generateStaticParams() {
  return (fallbackPosts as WPPost[]).map((post) => ({
    slug: post.slug,
  }));
}

function AdmissionsPoster({ secondary = false }: { secondary?: boolean }) {
  return (
    <Link
      href="/admissions"
      className={secondary ? "sticky top-28 hidden lg:block" : "block"}
    >
      <Image
        src="/assets/img/blog-admissions-2026-27.jpg"
        alt="Admissions open 2026–27 at Seedling International Academy, Jawahar Nagar, and Seedling Modern International Academy, Durgapura, Jaipur"
        width={768}
        height={1024}
        sizes="(min-width: 1024px) 300px, 320px"
        className="h-auto w-full rounded-xl shadow-md"
      />
    </Link>
  );
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getPosts(50),
  ]);

  if (!post) {
    notFound();
  }

  // Process content
  let content = post.content.rendered;

  // Remove WordPress-generated Table of Contents
  content = content.replace(/<div[^>]*class="[^"]*"[^>]*>[\s\S]*?<\/div>/gi, (match) => {
    const text = match.toLowerCase();
    if (text.includes('toc') || text.includes('table-of-contents') || text.includes('jm-toc')) return '';
    return match;
  });
  content = content.replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, (match) => {
    return match.toLowerCase().includes('toc') ? '' : match;
  });
  content = content.replace(/\[toc[^\]]*\]/gi, '');
  content = content.replace(/\[block[^>]*class="[^"]*jm-toc[^"]*"[^>]*\]/gi, '');
  content = content.replace(/<!--[^-]*-->/gi, '');

  // Remove internal links to WordPress domain
  content = content.replace(/https:\/\/cambridge\.seedlingschools\.com\/cms(?!\/wp-)/g, '');

  const headings: { id: string; level: number; text: string }[] = [];
  const usedIds = new Set<string>();
  content = content.replace(/<h([2-4])\b([^>]*)>([\s\S]*?)<\/h\1>/gi, (_, level, attrs, html) => {
    const text = stripHtml(html).trim();
    if (!text) return `<h${level}${attrs}>${html}</h${level}>`;

    const existingId = attrs.match(/\sid=(?:"([^"]+)"|'([^']+)')/i);
    const baseId = existingId?.[1] ?? existingId?.[2] ??
      (text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || "section");
    let id = baseId;
    for (let suffix = 2; usedIds.has(id); suffix++) {
      id = `${baseId}-${suffix}`;
    }
    usedIds.add(id);
    headings.push({ id, level: Number(level), text });

    const attributes = attrs.replace(/\sid=(?:"[^"]*"|'[^']*'|[^\s>]+)/i, "");
    return `<h${level}${attributes} id="${id.replace(/"/g, "&quot;")}">${html}</h${level}>`;
  });

  const otherPosts = allPosts.filter((candidate) => candidate.id !== post.id);
  const sharesCategory = (candidate: WPPost) =>
    candidate.categories.some((category) => post.categories.includes(category));
  const relatedPosts = [
    ...otherPosts.filter(sharesCategory),
    ...otherPosts.filter((candidate) => !sharesCategory(candidate)),
  ].slice(0, 9);

  const title = stripHtml(post.title.rendered);
  const postCategories = getPostCategories(post);
  const author = post._embedded?.author?.[0]?.name;
  const updatedDate = post.modified && formatDate(post.modified);
  const publishedDate = formatDate(post.date);
  const readTime = Math.max(1, Math.ceil(stripHtml(post.content.rendered).split(/\s+/).length / 200));

  return (
    <div className="bg-off-white font-dm">
      <AccordionInitializer />

      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pt-8 pb-14 sm:px-8 sm:pt-12 lg:grid-cols-[minmax(0,2.8fr)_minmax(0,1fr)]">
        <article className="min-w-0">
          <header className="mb-8">
            <h1 className="mb-5 font-playfair text-3xl leading-tight font-bold text-ink sm:text-[2rem] lg:text-[2.25rem]">
              {title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-text-light">
              {author && (
                <span className="inline-flex items-center gap-2 font-semibold text-ink">
                  <span className="grid size-8 place-items-center rounded-full border border-crimson/30 bg-crimson/5 text-crimson">
                    <UserRound size={16} aria-hidden="true" />
                  </span>
                  {author}
                </span>
              )}
              <span>Published <time dateTime={post.date}>{publishedDate}</time></span>
              {updatedDate && updatedDate !== publishedDate && (
                <span>Updated <time dateTime={post.modified}>{updatedDate}</time></span>
              )}
              <span>{readTime} min read</span>
              {postCategories.map((category) => (
                <span key={category} className="rounded-full border border-crimson/20 bg-crimson/5 px-2.5 py-1 text-xs font-semibold text-crimson">
                  {category}
                </span>
              ))}
            </div>
          </header>

          {/* WordPress serves featured images from its media library. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getMediaUrl(post)}
            alt={post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text || title}
            fetchPriority="high"
            className="aspect-[16/9] w-full object-cover shadow-md"
          />

          {headings.length > 0 && (
            <details className="group my-9 rounded-sm border border-sand">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-4 font-bold text-ink [&::-webkit-details-marker]:hidden">
                <List size={18} className="text-crimson" aria-hidden="true" />
                Table of Contents
                <ChevronDown size={18} className="ml-auto group-open:rotate-180" aria-hidden="true" />
              </summary>
              <nav aria-label="Table of Contents" className="space-y-1 border-t border-sand/50 px-5 py-3">
                {headings.map(({ id, level, text }) => (
                  <a
                    key={id}
                    href={`#${encodeURIComponent(id)}`}
                    className={`block py-1 text-sm text-crimson hover:underline ${level === 4 ? "pl-8" : level === 3 ? "pl-4" : ""}`}
                  >
                    {text}
                  </a>
                ))}
              </nav>
            </details>
          )}

          <div
            className="mt-9 font-dm text-[#133844] leading-relaxed [overflow-wrap:anywhere] [&_:is(h2,h3,h4)]:scroll-mt-28 [&_h2]:font-playfair [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#133844] [&_h2]:mt-12 [&_h2]:mb-5 [&_h2]:pl-4 [&_h2]:border-l-4 [&_h2]:border-crimson [&_h3]:font-playfair [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#133844] [&_h3]:mt-8 [&_h3]:mb-4 [&_h4]:font-bold [&_h4]:text-lg [&_h4]:text-[#133844] [&_h4]:mt-6 [&_h4]:mb-3 [&_p]:text-base [&_p]:leading-8 [&_p]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2.5 [&_li]:text-base [&_li]:leading-7 [&_a]:text-crimson [&_a]:underline [&_a]:hover:text-crimson-dark [&_blockquote]:border-l-4 [&_blockquote]:border-sand [&_blockquote]:pl-5 [&_blockquote]:py-3 [&_blockquote]:my-6 [&_blockquote]:text-text-light [&_img]:w-full [&_img]:rounded-2xl [&_img]:my-8 [&_img]:shadow-lg [&_figure]:my-8 [&_figcaption]:text-center [&_figcaption]:text-text-light [&_figcaption]:text-sm [&_figcaption]:mt-3 [&_hr]:border-sand/30 [&_hr]:my-10 [&_strong]:font-bold [&_em]:not-italic"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </article>

        <aside aria-label="Blog sidebar" className="mx-auto w-full max-w-xs space-y-4 lg:max-w-none">
          <AdmissionsPoster />

          {relatedPosts.length > 0 && (
            <nav aria-labelledby="related-blogs" className="rounded-xl border border-hairline bg-sand/20 px-5 py-4">
              <h2 id="related-blogs" className="border-b-2 border-royal-blue pb-2 font-playfair text-xl font-bold text-ink">
                Related Blogs
              </h2>
              <ul className="mt-2 divide-y divide-sand/60">
                {relatedPosts.map((relatedPost) => (
                  <li key={relatedPost.id}>
                    <Link href={`/blog/${relatedPost.slug}`} className="block py-2.5 text-sm leading-snug text-crimson hover:underline">
                      {stripHtml(relatedPost.title.rendered)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <AdmissionsPoster secondary />
        </aside>
      </div>
    </div>
  );
}
