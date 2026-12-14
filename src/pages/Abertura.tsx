import { useEffect, useRef } from 'react';

interface SplashPageProps { 
  onFinish: () => void; 
}

export function Abertura({ onFinish }: SplashPageProps) { 
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => { 
    // Função para gerar e tocar o som Tudum
    const playTudum = () => {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
        const ctx = audioCtxRef.current || new AudioContextClass();
        audioCtxRef.current = ctx;

        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const now = ctx.currentTime;

        // --- PRIMEIRO IMPACTO ("TU") ---
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(110, now);
        osc1.frequency.exponentialRampToValueAtTime(30, now + 0.35);
        
        gain1.gain.setValueAtTime(0.9, now);
        gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(now);
        osc1.stop(now + 0.35);

        // --- SEGUNDO IMPACTO MAIOR ("DUM!") ---
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(140, now + 0.1);
        osc2.frequency.exponentialRampToValueAtTime(35, now + 1.2);

        gain2.gain.setValueAtTime(0, now);
        gain2.gain.setValueAtTime(1.0, now + 0.1);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

        // Sub-grave encorpado
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(70, now + 0.1);
        subOsc.frequency.exponentialRampToValueAtTime(20, now + 1.0);

        subGain.gain.setValueAtTime(0, now);
        subGain.gain.setValueAtTime(0.7, now + 0.1);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        subOsc.connect(subGain);
        subGain.connect(ctx.destination);

        osc2.start(now + 0.1);
        osc2.stop(now + 1.2);
        subOsc.start(now + 0.1);
        subOsc.stop(now + 1.0);
      } catch {
        // Ignora silenciosamente para manter a transição fluida
      }
    };

    // Tenta executar o áudio automaticamente assim que monta a tela
    playTudum();

    // Listener silencioso de backup: se houver qualquer toque/movimento prévio do utilizador no app, o som é libertado de imediato
    const silentUnlock = () => {
      playTudum();
      window.removeEventListener('pointerdown', silentUnlock);
      window.removeEventListener('keydown', silentUnlock);
    };

    window.addEventListener('pointerdown', silentUnlock);
    window.addEventListener('keydown', silentUnlock);

    // Timer de transição automática natural para a próxima tela
    const timer = setTimeout(() => {
      onFinish();
    }, 2200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', silentUnlock);
      window.removeEventListener('keydown', silentUnlock);
    };
  }, [onFinish]);

  return (
    <main className="splash-screen flex flex-col items-center justify-center min-h-screen bg-black text-white relative select-none">
      <div className="splash-logo text-center">
        <span className="brand-mark large inline-block text-4xl font-bold bg-red-600 px-4 py-2 rounded-xl mb-4">V</span>
        <div>
          <strong className="text-3xl font-black tracking-wider block">
            VOLPI<span className="text-red-600">CINE+</span>
          </strong>
          <small className="text-zinc-400 text-xs tracking-widest uppercase">seu próximo vício</small>
        </div>
      </div>

      <div className="loading-line my-6"><span /></div>
    </main>
  ); 
}