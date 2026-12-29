import WritingNav from '../../components/WritingNav';
import { getAllPosts } from '../../content/posts';

export const metadata = {
  title: 'Writing — venki.dev',
  description: 'Notes on LLM agents, evaluation, and shipping ML.',
};

export default function WritingIndex() {
  const posts = getAllPosts();
  return (
    <>
      <WritingNav />
      <main className="article-wrap">
        <p className="post-list-head">
          <b>## writing</b> — notes on agents, evaluation, and shipping ML
        </p>
        <div className="writing-section">
          {posts.map((p) => (
            <div className="post-item" key={p.slug}>
              <a href={`/writing/${p.slug}`}>{p.title}</a>
              <div className="post-meta">
                {p.date} · {p.tags.join(' · ')}
              </div>
              <div className="post-sum">{p.summary}</div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
