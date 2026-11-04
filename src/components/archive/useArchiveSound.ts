import { useCallback, useEffect, useRef, useState } from 'react';

export function useArchiveSound() {
  const [enabled, setEnabled] = useState(false);
  const context = useRef<AudioContext | null>(null);
  const hum = useRef<OscillatorNode | null>(null);
  const humGain = useRef<GainNode | null>(null);
  const lastTick = useRef(0);
  const getContext = useCallback(() => {
    if (!context.current) context.current = new AudioContext();
    if (context.current.state === 'suspended') void context.current.resume();
    return context.current;
  }, []);
  const play = useCallback((kind: 'paper' | 'pin') => {
    if (!enabled) return;
    try {
      const ctx = getContext();
      if (kind === 'paper') {
        if (Date.now() - lastTick.current < 160) return;
        lastTick.current = Date.now();
        const buffer = ctx.createBuffer(1, ctx.sampleRate * 0.09, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
        const source = ctx.createBufferSource(); source.buffer = buffer;
        const filter = ctx.createBiquadFilter(); filter.type = 'highpass'; filter.frequency.value = [1700, 2200, 2900][Math.floor(Math.random() * 3)];
        const gain = ctx.createGain(); gain.gain.value = 0.015;
        source.connect(filter).connect(gain).connect(ctx.destination); source.start();
      } else {
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.frequency.setValueAtTime([560, 650, 780][Math.floor(Math.random() * 3)], ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.07);
        gain.gain.setValueAtTime(0.035, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.connect(gain).connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime + 0.08);
      }
    } catch { /* Audio is optional on unsupported browsers. */ }
  }, [enabled, getContext]);
  const toggle = () => { try { getContext(); setEnabled(value => !value); } catch { setEnabled(false); } };
  const setHum = useCallback((lights: boolean) => {
    try {
      if (!enabled) { humGain.current?.gain.setTargetAtTime(0, context.current?.currentTime ?? 0, 0.05); return; }
      const ctx = getContext();
      if (!hum.current) {
        hum.current = ctx.createOscillator(); hum.current.frequency.value = 60;
        humGain.current = ctx.createGain(); humGain.current.gain.value = 0;
        hum.current.connect(humGain.current).connect(ctx.destination); hum.current.start();
      }
      humGain.current?.gain.setTargetAtTime(lights ? 0.006 : 0, ctx.currentTime, 0.15);
    } catch { /* Do not interrupt the board for audio. */ }
  }, [enabled, getContext]);
  useEffect(() => () => { hum.current?.stop(); void context.current?.close(); }, []);
  return { enabled, toggle, play, setHum };
}