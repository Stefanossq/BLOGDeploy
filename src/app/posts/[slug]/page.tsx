'use client';
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import MatrixLoader from "@/components/MatrixLoader";

export default function PostView({ params }: { params: { slug: string } }) {
  const post = useQuery(api.jikan.getPostBySlug, { slug: params.slug });

  if (post === undefined) return <MatrixLoader />;
  if (post === null) return <div className="container"><h1>404 - Post Not Found</h1><Link href="/posts">Voltar</Link></div>;

  return (
    <div className="container">
        <nav style={{ marginBottom: '20px' }}>
            <Link href="/posts">← Voltar para Lista</Link>
        </nav>

        <article className="card">
            <header style={{ marginBottom: '30px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
                <h1 style={{ fontSize: '2.5rem', margin: '0 0 10px 0', color: 'var(--text-primary)' }}>{post.title}</h1>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    Por Kira (AI) | {new Date(post.published_date).toLocaleDateString()}
                </div>
            </header>

            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <img src={post.image_url} alt="Cover" style={{ maxHeight: '400px', boxShadow: '0 5px 15px rgba(0,0,0,0.3)', borderRadius: '8px' }} />
            </div>

            <div className="markdown-body">
                <ReactMarkdown>{post.content_markdown}</ReactMarkdown>
            </div>
        </article>
    </div>
  );
}