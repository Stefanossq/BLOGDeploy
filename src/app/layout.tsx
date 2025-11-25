'use client';
import React, { useEffect, useState } from "react";
import "./globals.css";
import ConvexClientProvider from "./ConvexClientProvider";
import { ClerkProvider, SignInButton, UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import WelcomeChatBot from "@/components/WelcomeChatBot";
import DevQuote from "@/components/DevQuote";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Default to dark theme
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ClerkProvider appearance={{ baseTheme: theme === 'dark' ? dark : undefined }}>
      <html lang="pt-BR">
        <body>
          <ConvexClientProvider>
            <header className="site-header">
                <Link href="/" className="header-logo">>_ BLOG_PESSOAL_SYSTEM</Link>
                
                <div className="header-controls">
                    <SignedIn>
                        <Link href="/admin/dashboard" style={{ fontSize: '0.8rem', border: 'none', color: 'var(--text-secondary)' }}>ADMIN</Link>
                        <UserButton />
                    </SignedIn>
                    <SignedOut>
                         <SignInButton mode="modal">
                            <button className="btn" style={{ fontSize: '0.7rem', padding: '5px 10px' }}>LOGIN</button>
                         </SignInButton>
                    </SignedOut>
                    <button className="theme-toggle" onClick={toggleTheme} title="Toggle Theme">
                        {theme === 'dark' ? '☀' : '☾'}
                    </button>
                </div>
            </header>

            <div className="container">
                {children}
            </div>

            <DevQuote />
            <WelcomeChatBot />
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
