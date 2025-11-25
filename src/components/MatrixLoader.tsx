'use client';
import { useEffect, useRef } from 'react';

export default function MatrixLoader() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;

        // Full screen
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        const letters = '010101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const fontSize = 14;
        const columns = canvas.width / fontSize;
        const drops = Array(Math.ceil(columns)).fill(1);

        const draw = () => {
            // Black BG with opacity for trail effect
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = '#0F0'; // Matrix Green (hardcoded for effect)
            ctx.font = `${fontSize}px monospace`;

            for(let i=0; i<drops.length; i++) {
                const text = letters[Math.floor(Math.random()*letters.length)];
                ctx.fillText(text, i*fontSize, drops[i]*fontSize);

                if(drops[i]*fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        const interval = setInterval(draw, 33);
        return () => {
            clearInterval(interval);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div style={{ 
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
            zIndex: 9999, background: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center' 
        }}>
            <canvas ref={canvasRef} style={{ display: 'block' }} />
            <h2 style={{ 
                position: 'absolute', color: 'white', background: 'black', padding: '10px', 
                border: '1px solid #0F0', borderRadius: '4px', fontFamily: 'monospace' 
            }}>
                ACCESSING MAINFRAME...
            </h2>
        </div>
    );
}
