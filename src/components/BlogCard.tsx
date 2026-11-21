import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogCategoryBySlug, formatPostDate as formatDate, type PostMeta } from "@/content/blog";

const BlogCard = ({ post, featured = false }: { post: PostMeta; featured?: boolean }) => {
  const category = blogCategoryBySlug(post.category);
  return (
    <article className={`blog-card reveal${featured ? " is-featured" : ""}`}>
      <div className="blog-meta">
        {category && <span className="dot-label">{category.name}</span>}
        <span><time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read</span>
        {post.draft && <span className="blog-draft">Draft</span>}
      </div>
      <h2>
        {/* The stretched link makes the whole card clickable while keeping one link per card. */}
        <Link to={`/blog/${post.slug}`} className="blog-card-link">{post.title}</Link>
      </h2>
      <p>{post.description}</p>
      <span className="text-link blog-read">Read article <ArrowRight size={17} /></span>
    </article>
  );
};

export default BlogCard;
