import { useEffect, useState, type MouseEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import BlogCard from "@/components/BlogCard";
import NotFound from "./NotFound";
import {
  blogCategoryBySlug,
  formatPostDate as formatDate,
  loadPostBody,
  postBySlug,
  preloadedBody,
  relatedPosts,
  type PostMeta,
} from "@/content/blog";
import { useSEO } from "@/hooks/use-seo";
import { SITE_URL } from "@/seo/routes";

const BODY_ID = "post-body";

/**
 * The body HTML comes from (1) the server-side registry during prerender, (2) the prerendered
 * DOM on first load, so hydration matches without downloading anything, or (3) a lazy chunk
 * on client-side navigation.
 */
const initialBody = (slug: string): string | null => {
  const ssr = preloadedBody(slug);
  if (ssr !== undefined) return ssr;
  if (typeof document === "undefined") return null;
  const el = document.getElementById(BODY_ID);
  return el?.dataset.slug === slug ? el.innerHTML : null;
};

const BlogPost = () => {
  const { slug = "" } = useParams();
  const post = postBySlug(slug);
  useSEO(post ? `/blog/${slug}` : "/404");
  if (!post) return <NotFound />;
  // Keyed so moving between posts starts with fresh state.
  return <Article key={post.slug} post={post} />;
};

const Article = ({ post }: { post: PostMeta }) => {
  const navigate = useNavigate();
  const [html, setHtml] = useState<string | null>(() => initialBody(post.slug));

  useEffect(() => {
    if (html !== null) return;
    let cancelled = false;
    loadPostBody(post.slug).then((body) => {
      if (!cancelled) setHtml(body ?? "");
    });
    return () => {
      cancelled = true;
    };
  }, [html, post.slug]);

  // Internal links inside the article use client-side navigation instead of a full reload.
  const onBodyClick = (e: MouseEvent<HTMLDivElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (
      !a ||
      !href?.startsWith("/") ||
      a.target ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    )
      return;
    e.preventDefault();
    navigate(href);
  };

  const url = `${SITE_URL}/blog/${post.slug}`;
  const category = blogCategoryBySlug(post.category);
  const related = relatedPosts(post);

  return (
    <div className="min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          inLanguage: "en",
          wordCount: post.wordCount,
          keywords: [post.keyword, ...post.tags].join(", "),
          articleSection: category?.name,
          image: "https://www.arrlink.com/images/social-preview.png",
          author:
            post.author === "ArrLink Team"
              ? { "@id": `${SITE_URL}/#organization` }
              : { "@type": "Person", name: post.author },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <Navbar />
      <main id="main-content">
        <article>
          <header className="wrap page-top">
            <div className="panel service-hero">
              <div>
                <Breadcrumbs
                  items={[
                    { label: "Blog", to: "/blog" },
                    ...(category
                      ? [
                          {
                            label: category.name,
                            to: `/blog/category/${category.slug}`,
                          },
                        ]
                      : []),
                    { label: post.title, to: `/blog/${post.slug}` },
                  ]}
                />
                <h1 className="page-title post-title">{post.title}</h1>
                <p className="lead">{post.description}</p>
                <div className="post-meta">
                  <span className="dot-label">{post.author}</span>
                  <span aria-hidden>·</span>
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  {post.updated && post.updated !== post.date && (
                    <>
                      <span aria-hidden>·</span>
                      <span>
                        Updated{" "}
                        <time dateTime={post.updated}>
                          {formatDate(post.updated)}
                        </time>
                      </span>
                    </>
                  )}
                  <span aria-hidden>·</span>
                  <span>{post.readingMinutes} min read</span>
                </div>
              </div>
            </div>
          </header>

          <div className="wrap section-gap">
            <div className="post-layout">
              <div className="panel post-body">
                {html === null ? (
                  <div
                    aria-busy="true"
                    className="min-h-[60vh] animate-pulse space-y-4"
                  >
                    {[80, 95, 70, 90, 60].map((w) => (
                      <div
                        key={w}
                        className="h-4 rounded bg-foreground/[0.06]"
                        style={{ width: `${w}%` }}
                      />
                    ))}
                  </div>
                ) : (
                  <div
                    id={BODY_ID}
                    data-slug={post.slug}
                    className="article-body"
                    onClick={onBodyClick}
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                )}

                {category && (
                  <aside className="post-cta">
                    <p className="dot-label">Work with ArrLink</p>
                    <p className="post-cta-title">Planning something like this? We build it.</p>
                    <div className="button-row">
                      <Link to="/contact" className="button">Book a free strategy call <ArrowUpRight size={17} /></Link>
                      <Link to={category.link.to} className="button button-light">{category.link.label} <ArrowRight size={17} /></Link>
                    </div>
                  </aside>
                )}
              </div>

              {post.headings.length > 2 && (
                <nav aria-label="On this page" className="post-toc">
                  <div>
                    <p className="dot-label">On this page</p>
                    <ol>
                      {post.headings.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                </nav>
              )}
            </div>
          </div>
        </article>

        {/* Renders the FAQPage structured data from the article's "## FAQ" section. */}
        {post.faqs.length > 0 && <FAQSection faqs={post.faqs} />}

        {related.length > 0 && (
          <section className="wrap section-gap">
            <div className="split-head on-canvas reveal">
              <p className="dot-label">Keep reading</p>
              <h2>More notes from the team.</h2>
            </div>
            <div className="blog-grid three">
              {related.map((p) => <BlogCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;
