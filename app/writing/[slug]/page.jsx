import WritingNav from '../../../components/WritingNav';
import { getAllPosts, getPostBySlug } from '../../../content/posts';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  return {
    title: post ? `${post.title} — venki.dev` : 'Writing — venki.dev',
    description: post ? post.summary : undefined,
  };
}

function Block({ block }) {
  if (block.type === 'h2') return <h2 className="a-h2">{block.text}</h2>;
  if (block.type === 'code')
    return (
      <pre className="a-code">
        <code>{block.text}</code>
      </pre>
    );
  if (block.type === 'ul')
    return (
      <ul className="a-ul">
        {block.items.map((it, j) => (
          <li key={j}>{it}</li>
        ))}
      </ul>
    );
  return <p className="a-p">{block.text}</p>;
}

export default function PostPage({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return (
      <>
        <WritingNav />
        <main className="article-wrap">
          <a className="back" href="/writing">
            ← all posts
          </a>
          <p className="a-p">Post not found.</p>
        </main>
      </>
    );
  }

  return (
    <>
      <WritingNav />
      <main className="article-wrap">
        <a className="back" href="/writing">
          ← all posts
        </a>
        <article className="article">
          <h1>{post.title}</h1>
          <div className="a-meta">{post.date}</div>
          <div className="tags">
            {post.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
          {post.body.map((b, i) => (
            <Block block={b} key={i} />
          ))}
        </article>
      </main>
    </>
  );
}
