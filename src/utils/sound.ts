let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'triangle',
  delay = 0,
  volume = 0.08
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Ignore audio context restrictions
  }
}

export function playQuestCompleteSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.07);
  playTone(659.25, 0.16, 'triangle', 0.07, 0.07);
  playTone(783.99, 0.24, 'sine', 0.14, 0.08);
}

export function playLevelUpSound(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.16, 'triangle', 0, 0.08);
  playTone(554.37, 0.16, 'triangle', 0.1, 0.08);
  playTone(659.25, 0.18, 'triangle', 0.2, 0.08);
  playTone(880, 0.42, 'sine', 0.3, 0.1);
}

export function playPurchaseSound(enabled: boolean) {
  if (!enabled) return;
  playTone(987.77, 0.09, 'sine', 0, 0.06);
  playTone(1318.51, 0.18, 'sine', 0.06, 0.07);
}

export function playEquipSound(enabled: boolean) {
  if (!enabled) return;
  playTone(392, 0.08, 'triangle', 0, 0.05);
  playTone(523.25, 0.12, 'triangle', 0.05, 0.06);
}
