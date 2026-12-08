
import { useEffect, useState } from 'react';
import blogPosts from '../data/blogPosts';

function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const syncArticleWithUrl = () => {
      const hash = window.location.hash;
      const articlePrefix = '#blog/';

      if (hash.startsWith(articlePrefix)) {
        const slug = hash.slice(articlePrefix.length);
        const post = blogPosts.find(item => item.slug === slug);
        setSelectedPost(post || null);
      } else {
        setSelectedPost(null);
      }
    };

    syncArticleWithUrl();

    window.addEventListener('hashchange', syncArticleWithUrl);

    return () => {
      window.removeEventListener('hashchange', syncArticleWithUrl);
    };
  }, []);

  const featuredPost = blogPosts.find(post => post.featured);
  const otherPosts = blogPosts.filter(post => !post.featured);

  if (selectedPost) {
    return (
      <section id="blog" className="blog-section">
        <article className="article-reader">
          <a href="#blog" className="back-to-blog">
            ← Back to all articles
          </a>

          <p className="blog-category">{selectedPost.category}</p>
          <h1>{selectedPost.title}</h1>

          <div className="blog-meta">
            <span>{selectedPost.readTime}</span>
            <span>{selectedPost.date}</span>
          </div>

          <p className="article-intro">{selectedPost.excerpt}</p>

          {selectedPost.content.map((section, index) => (
            <section className="article-content" key={index}>
              <h2>{section.heading}</h2>

              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
            </section>
          ))}

          <a href="#blog" className="back-to-blog">
            ← Explore more articles
          </a>
        </article>
      </section>
    );
  }

  return (
    <section id="blog" className="blog-section">
      <div className="section-heading">
        <p className="eyebrow">ENGINEERING JOURNAL</p>
        <h2>Ideas, experiments and <span>learnings.</span></h2>
        <p className="skills-intro">
          Sharing practical engineering experiences,
          AI experiments and lessons from building
          real-world technology solutions.
        </p>
      </div>

      {featuredPost && (
        <article className="featured-blog-card">
          <p className="blog-category">
            FEATURED · {featuredPost.category}
          </p>
          <h3>{featuredPost.title}</h3>
          <p>{featuredPost.excerpt}</p>

          <div className="blog-meta">
            <span>{featuredPost.readTime}</span>
            <span>{featuredPost.date}</span>
          </div>

          <a href={`#blog/${featuredPost.slug}`}>
            Read article ↗
          </a>
        </article>
      )}

      <div className="blog-grid">
        {otherPosts.map(post => (
          <article className="blog-card" key={post.id}>
            <p className="blog-category">{post.category}</p>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>

            <div className="blog-meta">
              <span>{post.readTime}</span>
              <span>{post.date}</span>
            </div>

            <a href={`#blog/${post.slug}`}>
              Read article ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
