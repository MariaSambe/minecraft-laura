import React, { useEffect, useRef } from 'react';

/**
 * Componente de Efeitos Sonoros
 * Cria sons suaves para interações do jogo
 */

export const SoundEffects = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Inicializar AudioContext
    const initAudio = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    };

    // Inicializar ao primeiro clique
    document.addEventListener('click', initAudio, { once: true });

    return () => {
      document.removeEventListener('click', initAudio);
    };
  }, []);

  const playPlaceSound = () => {
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.setValueAtTime(523.25, now); // Do
    osc.frequency.setValueAtTime(659.25, now + 0.1); // Mi
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

    osc.start(now);
    osc.stop(now + 0.2);
  };

  const playRemoveSound = () => {
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.setValueAtTime(659.25, now); // Mi
    osc.frequency.setValueAtTime(523.25, now + 0.1); // Do
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc.start(now);
    osc.stop(now + 0.15);
  };

  const playClickSound = () => {
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.frequency.setValueAtTime(800, now);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

    osc.start(now);
    osc.stop(now + 0.1);
  };

  // Expor funções globalmente para uso no GameEngine
  useEffect(() => {
    (window as any).playPlaceSound = playPlaceSound;
    (window as any).playRemoveSound = playRemoveSound;
    (window as any).playClickSound = playClickSound;
  }, []);

  return null;
};

// Funções auxiliares para uso em componentes
export const soundEffects = {
  place: () => (window as any).playPlaceSound?.(),
  remove: () => (window as any).playRemoveSound?.(),
  click: () => (window as any).playClickSound?.(),
};
