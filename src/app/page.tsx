import Link from 'next/link';
export default function HomePage() {
  return (
    <div className="container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>BLOG_PESSOAL_AI</h1>
      <p style={{ margin: '0 auto 40px auto' }}>Conectando Neural Net (Gemini) à Jikan API...</p>
      <Link href="/posts" className="btn">ACESSAR RECOMENDAÇÕES</Link>
    </div>
  );
}