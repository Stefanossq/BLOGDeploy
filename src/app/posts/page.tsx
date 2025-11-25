'use client';
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import MatrixLoader from "@/components/MatrixLoader";
import VibeMatcher from "@/components/VibeMatcher";

export default function PostsPage() {
  const posts = useQuery(api.jikan.getPosts);
  const latestGame = useQuery(api.jikan.getLatestGame);

  if (posts === undefined) return <MatrixLoader />;

  return (
    <div className="container" style={{ paddingTop: '20px' }}>
      <header style={{ marginBottom: '40px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <h1 style={{ fontSize: '2.5rem', color: 'var(--text-primary)' }}>Blog Posts</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Recomendações & Games.</p>
        </div>
        <Link href="/admin/dashboard" className="btn">Admin Panel</Link>
      </header>

      {/* VIBE MATCHER SECTION */}
      <section style={{ marginBottom: '40px' }}>
        <VibeMatcher />
      </section>

      {/* GAME OF THE WEEK SECTION */}
      {latestGame && (
          <section className="card" style={{ marginBottom: '40px', border: '1px solid var(--color-accent)' }}>
              <h2 style={{ fontSize: '1rem', color: 'var(--color-accent)', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '2px' }}>
                /// GAME_OF_THE_WEEK_PROTOCOL
              </h2>
              <div style={{ display: 'flex', gap: '20px', flexDirection: 'row', alignItems: 'start' }}>
                <img src={latestGame.thumbnail} alt={latestGame.title} style={{ width: '200px', borderRadius: '4px', border: '1px solid var(--border-color)' }} />
                <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0 0 5px 0' }}>{latestGame.title}</h3>
                    <div style={{ display: 'inline-block', padding: '2px 8px', background: 'var(--border-color)', borderRadius: '4px', fontSize: '0.8rem', marginBottom: '10px' }}>
                        {latestGame.platform}
                    </div>
                    <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: '0.9rem', borderLeft: '2px solid var(--color-accent)', paddingLeft: '10px', margin: '10px 0' }}>
                        "{latestGame.gemini_recommendation}"
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>{latestGame.short_description}</p>
                    <a href={latestGame.game_url} target="_blank" className="btn" style={{ display: 'inline-block', fontSize: '0.8rem' }}>
                        ACESSAR DADOS DO JOGO &rarr;
                    </a>
                </div>
              </div>
              <style jsx>{`
                @media (max-width: 768px) {
                    div[style*="flex-direction: row"] { flex-direction: column !important; }
                    img { width: 100% !important; }
                }
              `}</style>
          </section>
      )}

      <div style={{ display: 'grid', gap: '30px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {posts.length === 0 ? (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-secondary)' }}>
            <p>Nenhum post encontrado.</p>
            <br />
            <Link href="/admin/dashboard" style={{ color: 'var(--color-accent)' }}>Vá ao Dashboard para gerar conteúdo &rarr;</Link>
          </div>
        ) : (
          posts.map((post) => (
            <article key={post._id} className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ height: '200px', overflow: 'hidden', borderRadius: '4px 4px 0 0', borderBottom: '1px solid var(--border-color)', marginBottom: '15px' }}>
                 <img src={post.image_url} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover', border: 'none', borderRadius: 0 }} />
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h2 style={{ fontSize: '1.2rem', marginBottom: '10px', border: 'none', padding: 0, lineHeight: '1.3' }}>
                    <Link href={`/posts/${post.slug}`} style={{ textDecoration: 'none', border: 'none' }}>
                        {post.title}
                    </Link>
                  </h2>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>
                    {new Date(post.published_date).toLocaleDateString()}
                  </div>
                  <div style={{ marginTop: 'auto' }}>
                    <Link href={`/posts/${post.slug}`} className="btn" style={{ display: 'block', textAlign: 'center' }}>Ler Post</Link>
                  </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
