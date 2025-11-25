'use client';
import { useAction, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import Link from "next/link";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";
import TeamCards from "@/components/TeamCards";

const Dashboard = () => {
  const generatePosts = useAction(api.jikan.generateContent);
  const generateTeam = useAction(api.jikan.generateTeam);
  const generateGame = useAction(api.jikan.generateGame);
  
  const logs = useQuery(api.jikan.getAuditLogs);
  const posts = useQuery(api.jikan.getPosts);
  const latestTeam = useQuery(api.jikan.getTeams);
  const latestGame = useQuery(api.jikan.getLatestGame);
  
  const [isGenPosts, setIsGenPosts] = useState(false);
  const [isGenTeam, setIsGenTeam] = useState(false);
  const [isGenGame, setIsGenGame] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const handleGeneratePosts = async () => {
    setIsGenPosts(true);
    setStatusMsg("Iniciando protocolo de escrita via Gemini...");
    try {
        const result = await generatePosts();
        setStatusMsg(result);
    } catch (e) {
        setStatusMsg(`Erro: ${(e as Error).message}`);
    } finally {
        setIsGenPosts(false);
    }
  };

  const handleGenerateTeam = async () => {
    setIsGenTeam(true);
    setStatusMsg("Recrutando time...");
    try {
        await generateTeam();
        setStatusMsg("Novo time recrutado.");
    } catch (e) {
        setStatusMsg(`Erro: ${(e as Error).message}`);
    } finally {
        setIsGenTeam(false);
    }
  };

  const handleGenerateGame = async () => {
    setIsGenGame(true);
    setStatusMsg("Acessando mainframe FreeToGame...");
    try {
        await generateGame();
        setStatusMsg("Game da semana atualizado.");
    } catch (e) {
        setStatusMsg(`Erro: ${(e as Error).message}`);
    } finally {
        setIsGenGame(false);
    }
  };

  return (
    <div style={{ paddingTop: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px' }}>
        <div>
            <h1 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Painel de Controle</h1>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>/root/admin/dashboard</p>
        </div>
        <Link href="/posts" className="btn">Visualizar Blog</Link>
      </header>

      <section className="card" style={{ marginBottom: '25px' }}>
        <h2 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '15px', textTransform: 'uppercase' }}>System Health</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>POSTS</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{posts ? posts.length : '-'}</p>
            </div>
            <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border-color)', borderRight: '1px solid var(--border-color)' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>GEMINI API</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success-color)' }}>READY</p>
            </div>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>GAME DB</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: latestGame ? 'var(--success-color)' : 'var(--text-secondary)' }}>{latestGame ? 'ACTIVE' : 'EMPTY'}</p>
            </div>
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '25px' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            {/* GERAÇÃO DE POSTS */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Gerador de Conteúdo</h2>
                    <span style={{ fontSize: '0.7rem', background: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>AUTO-PILOT</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>
                    Gera 3 recomendações aleatórias de animes.
                </p>
                <button onClick={handleGeneratePosts} disabled={isGenPosts} className="btn" style={{ width: '100%' }}>
                    {isGenPosts ? "PROCESSANDO..." : "EXECUTAR PROTOCOLO"}
                </button>
            </div>

             {/* GERAÇÃO DE GAME */}
             <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Game da Semana</h2>
                    <span style={{ fontSize: '0.7rem', background: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-color)' }}>RANDOM ID</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '15px' }}>
                    Busca um jogo aleatório e gera recomendação tech.
                </p>
                {latestGame && (
                    <div style={{ marginBottom: '10px', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                        Atual: <strong>{latestGame.title}</strong>
                    </div>
                )}
                <button onClick={handleGenerateGame} disabled={isGenGame} className="btn" style={{ width: '100%' }}>
                    {isGenGame ? "BUSCANDO..." : "GERAR NOVO GAME"}
                </button>
            </div>

            {/* GERAÇÃO DE TIME */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Time Jikan</h2>
                </div>
                
                {latestTeam && latestTeam.length > 0 ? (
                    <div style={{ marginBottom: '20px' }}>
                        <TeamCards characters={latestTeam[0].characters} />
                    </div>
                ) : (
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Nenhum time recrutado.</p>
                )}

                <button onClick={handleGenerateTeam} disabled={isGenTeam} className="btn" style={{ width: '100%' }}>
                    {isGenTeam ? "RECRUTANDO..." : "GERAR NOVO TIME"}
                </button>
            </div>

            {statusMsg && (
                <div style={{ padding: '10px', background: 'var(--bg-color)', borderLeft: '2px solid var(--color-accent)', fontSize: '0.85rem' }}>
                    > {statusMsg}
                </div>
            )}

        </div>

        {/* LOGS */}
        <div className="card" style={{ maxHeight: '600px', overflowY: 'auto' }}>
            <h2 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '15px', textTransform: 'uppercase' }}>Audit Logs</h2>
            {!logs ? <p>Loading...</p> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {logs.map((log) => (
                        <div key={log._id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                                    {new Date(log.timestamp).toLocaleTimeString()}
                                </span>
                                <span style={{ 
                                    fontSize: '0.65rem', 
                                    padding: '2px 5px', 
                                    borderRadius: '3px',
                                    color: log.status === 'SUCCESS' ? 'var(--success-color)' : 'var(--error-color)',
                                    border: '1px solid currentColor'
                                }}>{log.status}</span>
                            </div>
                            <p style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '2px' }}>{log.action}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{log.output_summary}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>

      </div>
    </div>
  );
};

export default function AdminPage() {
    return (
        <>
            <SignedIn><Dashboard /></SignedIn>
            <SignedOut>
                <div style={{ textAlign: 'center', marginTop: '15vh' }}>
                    <h2 style={{ color: 'var(--color-accent)' }}>ACESSO NEGADO</h2>
                    <RedirectToSignIn />
                </div>
            </SignedOut>
        </>
    );
}
