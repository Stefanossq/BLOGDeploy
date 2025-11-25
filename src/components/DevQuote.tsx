'use client';
import { useEffect, useState } from 'react';

export default function DevQuote() {
    const [quote, setQuote] = useState<{anime: string, character: string, quote: string} | null>(null);

    useEffect(() => {
        fetch('https://api.animechan.io/v1/quotes/random')
            .then(res => res.json())
            .then(data => {
                if(data.quote) setQuote(data);
            })
            .catch(err => console.log("Quote fetch failed", err));
    }, []);

    if(!quote) return null;

    return (
        <div className="dev-quote">
            <p>"{quote.quote}"</p>
            <p style={{ marginTop: '5px', color: 'var(--color-accent)' }}>
                — {quote.character} ({quote.anime})
            </p>
        </div>
    );
}
