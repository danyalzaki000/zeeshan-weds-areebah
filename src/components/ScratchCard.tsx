import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ScratchCardProps {
  revealedText: string;
  promptText: string;
  isRevealed: boolean;
  onReveal: () => void;
}

export const ScratchCard: React.FC<ScratchCardProps> = ({
  revealedText,
  promptText,
  isRevealed,
  onReveal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const revealedRef = useRef(isRevealed);
  const [bursting, setBursting] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const triggerReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    if (!prefersReducedMotion) {
      setBursting(true);
      setTimeout(() => setBursting(false), 1200);
    }
    onReveal();
  }, [onReveal, prefersReducedMotion]);

  useEffect(() => {
    if (isRevealed) {
      revealedRef.current = true;
      return;
    }

    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;

    const initCanvas = () => {
      const rect = box.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.scale(dpr, dpr);

      // Metallic antique gold foil gradient
      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      grad.addColorStop(0, '#c7b083');
      grad.addColorStop(0.32, '#e6d4b1');
      grad.addColorStop(0.55, '#d1b785');
      grad.addColorStop(0.8, '#ebdcbd');
      grad.addColorStop(1, '#b69763');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, rect.width, rect.height);

      // Subtle diagonal foil sheen
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.22)';
      ctx.lineWidth = 1;
      for (let x = -rect.height; x < rect.width + rect.height; x += 14) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + rect.height * 0.6, rect.height);
        ctx.stroke();
      }

      // Foil prompt label
      ctx.fillStyle = '#62303c';
      ctx.font = '500 13px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(promptText, rect.width / 2, rect.height / 2, rect.width - 28);

      ctx.globalCompositeOperation = 'destination-out';
    };

    initCanvas();
  }, [isRevealed, promptText]);

  const eraseAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    // Sample cleared percentage
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const total = pixels.length / 4;
    for (let i = 3; i < pixels.length; i += 16) {
      if (pixels[i] === 0) cleared++;
    }
    if (cleared / (total / 4) > 0.44) {
      triggerReveal();
    }
  };

  const particles = Array.from({ length: 14 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 14;
    const dist = 54 + (i % 3) * 24;
    return {
      id: i,
      dx: Math.cos(angle) * dist,
      dy: Math.sin(angle) * dist,
    };
  });

  return (
    <div className="relative w-full max-w-[330px] mx-auto my-3">
      <div
        ref={boxRef}
        className="relative h-[86px] sm:h-[96px] w-full rounded-[3px] border border-[#c6a66d] bg-[#fffaf1] shadow-inner overflow-hidden touch-none select-none"
      >
        {/* Revealed Date Layer */}
        <div className="absolute inset-0 flex items-center justify-center font-display text-[23px] sm:text-[27px] tracking-[0.03em] text-[#762b3c]">
          {revealedText}
        </div>

        {/* Gold Foil Canvas */}
        {!isRevealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              drawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              eraseAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) eraseAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerCancel={() => {
              drawingRef.current = false;
            }}
            className="absolute inset-0 h-full w-full cursor-crosshair touch-none transition-opacity duration-500"
            aria-label="Scratch off gold foil to reveal Nikah date"
          />
        )}
      </div>

      {/* Subtle accessible fallback */}
      {!isRevealed && (
        <button
          type="button"
          onClick={triggerReveal}
          className="mt-1.5 text-[11px] font-display uppercase tracking-[0.14em] text-[#95636b] hover:text-[#762b3c] underline underline-offset-4 decoration-[#b89a61]/60 transition-colors cursor-pointer"
        >
          Or tap to reveal
        </button>
      )}

      {/* Gold Dust Celebration Particles */}
      {bursting &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, x: p.dx, y: p.dy, scale: 0.15 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#fff7d1] to-[#b89a61]"
          />
        ))}
    </div>
  );
};
