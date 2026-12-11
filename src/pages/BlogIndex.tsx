import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import CTASection from "@/components/CTASection";
import BlogCard from "@/components/BlogCard";
import NotFound from "./NotFound";
import { activeCategories, blogCategoryBySlug, posts, postsInCategory } from "@/content/blog";
import { useSEO } from "@/hooks/use-seo";
import { SITE_URL } from "@/seo/routes";

/** /blog and /blog/category/:category share this page. */
const BlogIndex = () => {
  const { category: categorySlug } = useParams();
  const category = categorySlug ? blogCategoryBySlug(categorySlug) : undefined;
  const list = category ? postsInCategory(category.slug) : posts;
  const missing = categorySlug !== undefined && (!category || list.length === 0);
  const path = category ? `/blog/category/${category.slug}` : "/blog";
  useSEO(missing ? "/404" : path);
  if (missing) return <NotFound />;

  const crumbs: Crumb[] = [{ label: "Blog", to: "/blog" }];
  if (category) crumbs.push({ label: category.name, to: path });
  const [first, ...rest] = list;

  return (
    <div className="min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": category ? "CollectionPage" : "Blog",
          "@id": `${SITE_URL}${path}#blog`,
          name: category ? `${category.name} — ArrLink Blog` : "ArrLink Blog",
          url: `${SITE_URL}${path}`,
          publisher: { "@id": `${SITE_URL}/#organization` },
          [category ? "hasPart" : "blogPost"]: list.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blog/${p.slug}`,
            datePublished: p.date,
          })),
        }}
      />
      <Navbar />
      <main id="main-content">
        <section className="wrap page-top">
          <div className="panel service-hero">
            <Breadcrumbs items={crumbs} />
            <h1 className="page-title">{category ? <>{category.name} <span className="font-serif">articles.</span></> : <>Engineering notes on <span className="font-serif">AI &amp; software.</span></>}</h1>
            <p className="lead">
              {category
                ? category.description
                : "Practical guides on AI agents, generative AI, MVPs, custom software, SaaS and manufacturing software — costs, architecture and lessons from the systems we build."}
            </p>
            {activeCategories().length > 1 && (
              <nav aria-label="Blog categories" className="chip-row">
                <ul>
                  <li><CategoryChip to="/blog" label="All" active={!category} /></li>
                  {activeCategories().map((c) => (
                    <li key={c.slug}>
                      <CategoryChip to={`/blog/category/${c.slug}`} label={c.name} active={category?.slug === c.slug} />
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </section>

        <section className="wrap section-gap">
          {list.length === 0 ? (
            <p className="copy">The first articles are on their way.</p>
          ) : (
            <div className="blog-grid">
              {first && <BlogCard post={first} featured />}
              {rest.map((p) => <BlogCard key={p.slug} post={p} />)}
            </div>
          )}
          {category && (
            <p className="section-footnote">
              Need help with this? <Link to={category.link.to} className="inline-link">See our {category.link.label.toLowerCase()} services</Link>.
            </p>
          )}
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

const CategoryChip = ({ to, label, active }: { to: string; label: string; active: boolean }) => (
  <Link to={to} aria-current={active ? "page" : undefined} className={`chip${active ? " is-active" : ""}`}>
    {label}
  </Link>
);

export default BlogIndex;
