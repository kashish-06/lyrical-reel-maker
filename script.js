const fontOptions = [
  {
    id: 'playfair',
    name: 'Playfair',
    label: 'Editorial Serif',
    sample: 'Dil ki baat',
    value: "'Playfair Display', serif"
  },
  {
    id: 'dancing',
    name: 'Dancing Script',
    label: 'Romantic Script',
    sample: 'Sitaaron si raat',
    value: "'Dancing Script', cursive"
  },
  {
    id: 'poppins',
    name: 'Poppins',
    label: 'Modern Clean',
    sample: 'Soft moments',
    value: "'Poppins', sans-serif"
  },
  {
    id: 'cinzel',
    name: 'Cinzel',
    label: 'Classic Royal',
    sample: 'Eternal love',
    value: "'Cinzel', serif"
  },
  {
    id: 'cormorant',
    name: 'Cormorant',
    label: 'Poetic Italic',
    sample: 'Kuch lamhe',
    value: "'Cormorant Garamond', serif"
  }
];

const colorPresets = [
  // Neutrals & Classic
  { name: 'Pure White', hex: '#ffffff' },
  { name: 'Ivory Silk', hex: '#f8fafc' },
  { name: 'Warm Cream', hex: '#fef3c7' },
  { name: 'Soft Silver', hex: '#cbd5e1' },
  { name: 'Slate Grey', hex: '#64748b' },
  { name: 'Charcoal', hex: '#1e293b' },
  { name: 'Midnight Ink', hex: '#1e1b4b' },
  { name: 'Pure Black', hex: '#09090b' },

  // Warm, Gold & Romantic
  { name: 'Golden Sand', hex: '#fde68a' },
  { name: 'Sunny Amber', hex: '#fbbf24' },
  { name: 'Warm Peach', hex: '#fdba74' },
  { name: 'Coral Sunset', hex: '#fb7185' },
  { name: 'Rose Blush', hex: '#fda4af' },
  { name: 'Deep Rose', hex: '#9f1239' },
  { name: 'Wine Velvet', hex: '#3d1e2e' },
  { name: 'Espresso', hex: '#3b1708' },

  // Cool, Pastel & Nature
  { name: 'Mint Breeze', hex: '#a7f3d0' },
  { name: 'Emerald Leaf', hex: '#10b981' },
  { name: 'Ocean Teal', hex: '#2dd4bf' },
  { name: 'Sky Glow', hex: '#7dd3fc' },
  { name: 'Royal Blue', hex: '#3b82f6' },
  { name: 'Soft Lavender', hex: '#d8b4fe' },
  { name: 'Electric Violet', hex: '#a855f7' },
  { name: 'Pink Glow', hex: '#f472b6' }
];

const positionLabels = {
  'top-left': 'Top Left',
  'top-center': 'Top',
  'top-right': 'Top Right',
  'center-left': 'Left',
  center: 'Center',
  'center-right': 'Right',
  'bottom-left': 'Bottom Left',
  'bottom-center': 'Bottom',
  'bottom-right': 'Bottom Right'
};

const builtInGenres = [
  {
    id: 'instrumental',
    label: '🎹 Instrumental',
    name: 'Warm Instrumental',
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 349.23],
    tempo: 0.75,
    wave: 'sine'
  },
  {
    id: 'love',
    label: '💖 Love',
    name: 'Romantic Soft Melody',
    notes: [220.0, 277.18, 329.63, 415.3, 329.63, 277.18, 246.94, 329.63],
    tempo: 0.85,
    wave: 'triangle'
  },
  {
    id: 'sad',
    label: '🌧️ Sad',
    name: 'Melancholic Piano',
    notes: [196.0, 233.08, 293.66, 349.23, 293.66, 233.08, 174.61, 220.0],
    tempo: 1.05,
    wave: 'sine'
  },
  {
    id: 'calm',
    label: '🌙 Calm Lo-Fi',
    name: 'Dreamy Evening Pad',
    notes: [174.61, 220.0, 261.63, 329.63, 261.63, 220.0, 196.0, 246.94],
    tempo: 0.95,
    wave: 'triangle'
  }
];

const themePalettes = {
  'theme-pastel': { stops: ['#ff9a9e', '#fad0c4', '#fbc2eb'], defaultText: '#3d1e2e' },
  'theme-classy': { stops: ['#090d16', '#172038', '#05070c'], defaultText: '#f8fafc' },
  'theme-sunrise': { stops: ['#f6d365', '#fda085', '#f093fb'], defaultText: '#3b1708' },
  'theme-emerald': { stops: ['#042f2e', '#065f46', '#021d1c'], defaultText: '#ecfdf5' },
  'theme-rose': { stops: ['#2c0714', '#701a32', '#16050b'], defaultText: '#fff1f2' },
  'theme-lavender': { stops: ['#1e1b4b', '#4c1d95', '#0f172a'], defaultText: '#f5f3ff' }
};

const templates = [
  {
    id: 'pastel',
    title: 'Floating Hearts',
    badge: 'Hearts',
    effect: 'hearts',
    themeClass: 'theme-pastel',
    font: "'Playfair Display', serif",
    fontSize: 25,
    textColor: '#3d1e2e',
    quote: 'Dil ki baat lafzon mein aayi hai,\nTere saath har subah muskurayi hai.',
    author: 'For You',
    mode: 'exact'
  },
  {
    id: 'classy',
    title: 'Rainy Night',
    badge: 'Rain',
    effect: 'rain',
    themeClass: 'theme-classy',
    font: "'Poppins', sans-serif",
    fontSize: 22,
    textColor: '#f8fafc',
    quote: 'Kuch lamhe bas mehsoos kiye jaate hain,\nLafz unhe poora bayaan nahi kar paate.',
    author: 'Late Night Notes',
    mode: 'static'
  },
  {
    id: 'sunrise',
    title: 'Golden Bokeh',
    badge: 'Bokeh',
    effect: 'bokeh',
    themeClass: 'theme-sunrise',
    font: "'Cormorant Garamond', serif",
    fontSize: 27,
    textColor: '#3b1708',
    quote: 'Manwa laage, O manwa laage,\nTere bina kuch bhi na bhaaye.',
    author: 'Morning Vibe',
    mode: 'exact'
  },
  {
    id: 'emerald',
    title: 'Firefly Forest',
    badge: 'Fireflies',
    effect: 'fireflies',
    themeClass: 'theme-emerald',
    font: "'Playfair Display', serif",
    fontSize: 24,
    textColor: '#ecfdf5',
    quote: 'Shaant hawa, hara mausam,\nAur bas tera khayaal.',
    author: 'Serenity',
    mode: 'static'
  },
  {
    id: 'rose',
    title: 'Rose Petals',
    badge: 'Petals',
    effect: 'petals',
    themeClass: 'theme-rose',
    font: "'Cinzel', serif",
    fontSize: 21,
    textColor: '#fff1f2',
    quote: 'Tujhe dekha toh yeh jaana sanam,\nPyaar hota hai deewana sanam.',
    author: 'Classic Romance',
    mode: 'exact'
  },
  {
    id: 'lavender',
    title: 'Starry Sky',
    badge: 'Stars',
    effect: 'stars',
    themeClass: 'theme-lavender',
    font: "'Dancing Script', cursive",
    fontSize: 30,
    textColor: '#f5f3ff',
    quote: 'Sitaaron se bhari raat mein,\nBas tera hi naam chamakta hai.',
    author: 'Dreamer',
    mode: 'static'
  }
];

const templateGrid = document.getElementById('templateGrid');
const fontStyleGrid = document.getElementById('fontStyleGrid');
const fontColorSwatches = document.getElementById('fontColorSwatches');
const fontColorPicker = document.getElementById('fontColorPicker');
const fontColorHex = document.getElementById('fontColorHex');
const hueSpectrumRange = document.getElementById('hueSpectrumRange');
const positionGrid = document.getElementById('positionGrid');
const textPositionLabel = document.getElementById('textPositionLabel');
const genreGrid = document.getElementById('genreGrid');
const activeFontLabel = document.getElementById('activeFontLabel');
const particleToggle = document.getElementById('particleToggle');
const textModeSelect = document.getElementById('textModeSelect');
const fontSizeRange = document.getElementById('fontSizeRange');
const fontSizeValue = document.getElementById('fontSizeValue');
const quoteInput = document.getElementById('quoteInput');
const authorInput = document.getElementById('authorInput');
const quoteDisplay = document.getElementById('quoteDisplay');
const authorDisplay = document.getElementById('authorDisplay');
const reelFrame = document.getElementById('reelFrame');
const reelContentEl = document.querySelector('.reel-content');
const replayBtn = document.getElementById('replayBtn');
const recordBtn = document.getElementById('recordBtn');
const durationSelect = document.getElementById('durationSelect');
const recordStatus = document.getElementById('recordStatus');
const previewPlayPauseBtn = document.getElementById('previewPlayPauseBtn');
const previewStateText = document.getElementById('previewStateText');
const bgUpload = document.getElementById('bgUpload');
const clearBgBtn = document.getElementById('clearBgBtn');
const customBgImg = document.getElementById('customBgImg');
const customBgVideo = document.getElementById('customBgVideo');
const audioUpload = document.getElementById('audioUpload');
const clearAudioBtn = document.getElementById('clearAudioBtn');
const audioSourceBadge = document.getElementById('audioSourceBadge');
const audioDurationLabel = document.getElementById('audioDurationLabel');
const waveformScrubber = document.getElementById('waveformScrubber');
const waveformCanvas = document.getElementById('waveformCanvas');
const wfCtx = waveformCanvas.getContext('2d');
const dimLeft = document.getElementById('dimLeft');
const dimRight = document.getElementById('dimRight');
const selectionBox = document.getElementById('selectionBox');
const handleLeft = document.getElementById('handleLeft');
const handleRight = document.getElementById('handleRight');
const audioStartInput = document.getElementById('audioStartInput');
const audioEndInput = document.getElementById('audioEndInput');
const trimSummaryLabel = document.getElementById('trimSummaryLabel');
const audioToggleBtn = document.getElementById('audioToggleBtn');
const audioFileName = document.getElementById('audioFileName');
const bgAudio = document.getElementById('bgAudio');
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

const playheadEl = document.createElement('div');
playheadEl.className = 'waveform-playhead';
waveformScrubber.appendChild(playheadEl);

let typewriterTimer = null;
let currentEffect = 'hearts';
let currentThemeClass = 'theme-pastel';
let currentFontValue = "'Playfair Display', serif";
let currentFontColor = '#3d1e2e';
let currentTextPosition = 'center';
let particles = [];
let activeBgUrl = null;
let activeAudioUrl = null;
let audioTotalDuration = 60;
let isCustomUploadedAudio = false;
let waveformBars = [];
const builtInUrlCache = {};

let isPreviewPaused = false;

let beatAnalyser = null;
let beatFreqData = null;
let currentBeatEnergy = 0;

let dragMode = null;
let dragStartX = 0;
let dragInitialStartSec = 0;
let dragInitialEndSec = 15;

let mediaRecorder = null;
let recordedChunks = [];
let isRecording = false;
let recordStartTime = 0;
let recordTimerInterval = null;
let recordAutoStopTimeout = null;
let audioCtx = null;
let audioSourceNode = null;
let audioDestNode = null;

function isMobileViewport() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768;
}

function setTextPosition(posKey) {
  currentTextPosition = positionLabels[posKey] ? posKey : 'center';
  if (textPositionLabel) {
    textPositionLabel.textContent = positionLabels[currentTextPosition];
  }
  if (reelContentEl) {
    reelContentEl.className = `reel-content pos-${currentTextPosition}`;
  }
  document.querySelectorAll('.pos-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pos === currentTextPosition);
  });
}

function hslToHex(h, s, l) {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = lNorm - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function setFontColorValue(hexColor) {
  const normalized = (hexColor || '#ffffff').toLowerCase();
  currentFontColor = normalized;
  if (fontColorPicker) fontColorPicker.value = normalized;
  if (fontColorHex) fontColorHex.textContent = normalized.toUpperCase();

  quoteDisplay.style.color = normalized;
  authorDisplay.style.color = normalized;

  document.querySelectorAll('.color-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.color === normalized);
  });
}

function buildFontColorSwatches() {
  if (!fontColorSwatches) return;
  fontColorSwatches.innerHTML = '';
  colorPresets.forEach((preset) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'color-chip';
    chip.dataset.color = preset.hex.toLowerCase();
    chip.title = `${preset.name} (${preset.hex.toUpperCase()})`;
    chip.style.backgroundColor = preset.hex;
    chip.addEventListener('click', () => setFontColorValue(preset.hex));
    fontColorSwatches.appendChild(chip);
  });
}

function getTargetReelSeconds() {
  const { start, end } = getAudioSegment();
  const clipSec = Math.max(1, Number((end - start).toFixed(1)));
  if (durationSelect.value === 'song') {
    return clipSec;
  }
  return Number(durationSelect.value) || clipSec;
}

function updateReadyStatusText() {
  if (isRecording) return;
  const sec = getTargetReelSeconds();
  const modeNote = durationSelect.value === 'song' ? 'Song Sync' : 'Fixed';
  const resNote = isMobileViewport() ? '720p' : '1080p';
  recordStatus.textContent = `Ready (${sec.toFixed(1)}s • ${modeNote} • ${resNote})`;
}

function setPreviewPausedState(paused) {
  isPreviewPaused = paused;
  if (paused) {
    previewPlayPauseBtn.textContent = '▶ Play Preview';
    previewStateText.textContent = 'Preview Paused';
    if (!customBgVideo.classList.contains('hidden')) {
      customBgVideo.pause();
    }
    if (!isRecording && bgAudio.src && !bgAudio.paused) {
      bgAudio.pause();
    }
  } else {
    previewPlayPauseBtn.textContent = '⏸ Pause Preview';
    previewStateText.textContent = 'Playing Preview';
    if (!customBgVideo.classList.contains('hidden')) {
      customBgVideo.play().catch(() => {});
    }
    if (bgAudio.src && bgAudio.paused) {
      enforceSelectionBounds();
      bgAudio.play().catch(() => {});
    }
  }
}

function enforceSelectionBounds() {
  if (!bgAudio.src) return;
  const { start, end } = getAudioSegment();
  if (bgAudio.currentTime < start - 0.05 || bgAudio.currentTime >= end - 0.03) {
    bgAudio.currentTime = start;
  }
}

function ensureAudioGraph() {
  if (!bgAudio.src) return null;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
      audioSourceNode = audioCtx.createMediaElementSource(bgAudio);
      beatAnalyser = audioCtx.createAnalyser();
      beatAnalyser.fftSize = 128;
      beatFreqData = new Uint8Array(beatAnalyser.frequencyBinCount);

      audioDestNode = audioCtx.createMediaStreamDestination();
      audioSourceNode.connect(beatAnalyser);
      beatAnalyser.connect(audioCtx.destination);
      beatAnalyser.connect(audioDestNode);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch (err) {
    return null;
  }
}

function sampleBeatEnergy(nowSec) {
  if (!bgAudio.src || bgAudio.paused || isPreviewPaused) {
    currentBeatEnergy += (0 - currentBeatEnergy) * 0.15;
    return currentBeatEnergy;
  }

  enforceSelectionBounds();

  let rawEnergy = 0;
  if (beatAnalyser && beatFreqData) {
    beatAnalyser.getByteFrequencyData(beatFreqData);
    let sum = 0;
    const count = Math.min(24, beatFreqData.length);
    for (let i = 0; i < count; i++) {
      sum += beatFreqData[i];
    }
    rawEnergy = sum / (count * 255);
  }

  if (rawEnergy < 0.03) {
    const pulse = (Math.sin(nowSec * Math.PI * 3.2) + 1) * 0.5;
    rawEnergy = 0.25 + pulse * 0.45;
  }

  currentBeatEnergy += (Math.min(1, rawEnergy * 1.45) - currentBeatEnergy) * 0.28;
  return currentBeatEnergy;
}

function generateDefaultWaveformBars(count = 64) {
  const bars = [];
  for (let i = 0; i < count; i++) {
    const wave = Math.abs(Math.sin(i * 0.35)) * 0.65 + Math.abs(Math.cos(i * 0.17)) * 0.35;
    bars.push(Math.max(0.2, Math.min(1, wave)));
  }
  return bars;
}

function drawWaveform(beatEnergy = 0) {
  const dpr = window.devicePixelRatio || 1;
  const width = waveformScrubber.clientWidth || 350;
  const height = waveformScrubber.clientHeight || 54;

  waveformCanvas.width = width * dpr;
  waveformCanvas.height = height * dpr;
  wfCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  wfCtx.clearRect(0, 0, width, height);

  const bars = waveformBars.length ? waveformBars : generateDefaultWaveformBars(64);
  const gap = 3;
  const barWidth = Math.max(2, (width - gap * (bars.length - 1)) / bars.length);

  const { start, end } = getAudioSegment();
  const total = Math.max(audioTotalDuration, 1);
  const currentSec = bgAudio.currentTime || 0;
  const clampedPlaySec = Math.max(start, Math.min(end, currentSec));
  const playRatio = Math.max(0, Math.min(1, clampedPlaySec / total));

  bars.forEach((amp, i) => {
    const barRatio = i / Math.max(1, bars.length - 1);
    const barSec = barRatio * total;
    const inSelection = barSec >= start && barSec <= end;
    const nearPlayhead = !bgAudio.paused && inSelection && Math.abs(barRatio - playRatio) < 0.045;

    const beatBoost = !bgAudio.paused && inSelection ? beatEnergy * 0.24 : 0;
    const barH = Math.max(6, Math.min(1, amp + beatBoost) * (height - 12));
    const x = i * (barWidth + gap);
    const y = (height - barH) / 2;

    if (!inSelection) {
      wfCtx.fillStyle = 'rgba(100, 116, 139, 0.25)';
      wfCtx.shadowBlur = 0;
    } else if (nearPlayhead || (!bgAudio.paused && beatEnergy > 0.58)) {
      const alpha = Math.min(1, 0.8 + beatEnergy * 0.2);
      wfCtx.fillStyle = `rgba(255, 250, 205, ${alpha})`;
      wfCtx.shadowColor = 'rgba(250, 204, 21, 0.9)';
      wfCtx.shadowBlur = 9 * Math.max(0.4, beatEnergy);
    } else {
      wfCtx.fillStyle = `rgba(250, 204, 21, ${0.72 + (!bgAudio.paused ? beatEnergy * 0.22 : 0)})`;
      wfCtx.shadowBlur = 0;
    }

    wfCtx.beginPath();
    wfCtx.roundRect(x, y, barWidth, barH, 2);
    wfCtx.fill();
  });

  wfCtx.shadowBlur = 0;

  if (!bgAudio.paused && bgAudio.src) {
    playheadEl.classList.add('active');
    playheadEl.style.left = `${(playRatio * 100).toFixed(2)}%`;
    selectionBox.classList.add('beat-pulse');
    selectionBox.style.setProperty('--beat-glow', `${Math.round(beatEnergy * 14)}px`);
  } else {
    playheadEl.classList.remove('active');
    selectionBox.classList.remove('beat-pulse');
    selectionBox.style.removeProperty('--beat-glow');
  }
}

function extractWaveformFromBuffer(arrayBuffer) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    waveformBars = generateDefaultWaveformBars(64);
    drawWaveform(0);
    return;
  }

  const tempCtx = new AudioContextClass();
  tempCtx
    .decodeAudioData(arrayBuffer.slice(0))
    .then((decoded) => {
      const channelData = decoded.getChannelData(0);
      const barCount = 64;
      const blockSize = Math.max(1, Math.floor(channelData.length / barCount));
      const bars = [];

      for (let i = 0; i < barCount; i++) {
        let sum = 0;
        const startIdx = i * blockSize;
        const endIdx = Math.min(channelData.length, startIdx + blockSize);
        for (let j = startIdx; j < endIdx; j++) {
          sum += Math.abs(channelData[j]);
        }
        const avg = sum / Math.max(1, endIdx - startIdx);
        bars.push(Math.max(0.18, Math.min(1, avg * 3.2)));
      }
      waveformBars = bars;
      drawWaveform(currentBeatEnergy);
      tempCtx.close().catch(() => {});
    })
    .catch(() => {
      waveformBars = generateDefaultWaveformBars(64);
      drawWaveform(currentBeatEnergy);
      tempCtx.close().catch(() => {});
    });
}

function createGenreWavUrl(genre, totalSec = 60) {
  if (builtInUrlCache[genre.id]) {
    return builtInUrlCache[genre.id];
  }

  const sampleRate = 22050;
  const numSamples = sampleRate * totalSec;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const stepIndex = Math.floor(t / genre.tempo) % genre.notes.length;
    const localT = t % genre.tempo;
    const freq = genre.notes[stepIndex];

    const attack = Math.min(1, localT / 0.12);
    const release = Math.max(0, 1 - Math.max(0, localT - (genre.tempo - 0.2)) / 0.2);
    const env = attack * release * 0.22;

    let sampleVal = 0;
    if (genre.wave === 'triangle') {
      const p = (localT * freq) % 1;
      sampleVal = (4 * Math.abs(p - 0.5) - 1) * env;
    } else {
      sampleVal = (Math.sin(2 * Math.PI * freq * localT) + 0.35 * Math.sin(2 * Math.PI * freq * 0.5 * localT)) * env;
    }

    const clamped = Math.max(-1, Math.min(1, sampleVal));
    view.setInt16(44 + i * 2, clamped * 32767, true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  const url = URL.createObjectURL(blob);
  builtInUrlCache[genre.id] = url;
  return url;
}

function selectBuiltInGenre(genre, autoPlay = true) {
  isCustomUploadedAudio = false;
  clearAudioBtn.classList.add('hidden');
  audioUpload.value = '';
  audioSourceBadge.textContent = 'Built-in';
  audioFileName.textContent = genre.name;

  document.querySelectorAll('.genre-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.genreId === genre.id);
  });

  waveformBars = generateDefaultWaveformBars(64);
  drawWaveform(0);

  bgAudio.src = createGenreWavUrl(genre, 60);
  audioTotalDuration = 60;
  setSegmentValues(0, 15);

  if (autoPlay && !isPreviewPaused) {
    playAudioSegmentFromStart();
  }
}

function getAudioSegment() {
  const maxDur = audioTotalDuration > 0 ? audioTotalDuration : 60;
  let start = Number(audioStartInput.value);
  let end = Number(audioEndInput.value);

  if (Number.isNaN(start) || start < 0) start = 0;
  if (start > Math.max(0, maxDur - 0.5)) {
    start = Math.max(0, maxDur - 0.5);
  }

  if (Number.isNaN(end) || end <= start) {
    end = Math.min(maxDur, start + 15);
  }
  if (end > maxDur) {
    end = maxDur;
  }

  return { start, end };
}

function updateSelectionBoxUI(start, end) {
  const total = Math.max(audioTotalDuration, 1);
  const leftPct = Math.max(0, Math.min(100, (start / total) * 100));
  const rightPct = Math.max(0, Math.min(100, (end / total) * 100));
  const widthPct = Math.max(4, rightPct - leftPct);

  selectionBox.style.left = `${leftPct}%`;
  selectionBox.style.width = `${widthPct}%`;
  dimLeft.style.width = `${leftPct}%`;
  dimRight.style.width = `${Math.max(0, 100 - (leftPct + widthPct))}%`;
}

function setSegmentValues(startVal, endVal) {
  const maxDur = audioTotalDuration > 0 ? audioTotalDuration : 60;
  const minGap = Math.min(1, maxDur);
  let start = Math.max(0, Math.min(maxDur - minGap, Number(startVal) || 0));
  let end = Math.max(start + minGap, Math.min(maxDur, Number(endVal) || start + 15));

  start = Number(start.toFixed(1));
  end = Number(end.toFixed(1));
  const segLen = Number((end - start).toFixed(1));

  audioStartInput.value = start;
  audioEndInput.value = end;
  audioStartInput.max = Math.max(0, maxDur - minGap).toFixed(1);
  audioEndInput.max = maxDur.toFixed(1);

  audioDurationLabel.textContent = `Total: ${maxDur.toFixed(1)}s`;
  trimSummaryLabel.textContent = `Selected: ${start.toFixed(1)}s – ${end.toFixed(1)}s (Reel: ${segLen.toFixed(1)}s)`;
  updateSelectionBoxUI(start, end);
  updateReadyStatusText();
  drawWaveform(currentBeatEnergy);

  if (!bgAudio.paused && (bgAudio.currentTime < start || bgAudio.currentTime >= end)) {
    bgAudio.currentTime = start;
  }
}

function playAudioSegmentFromStart() {
  if (!bgAudio.src) return;
  ensureAudioGraph();
  const { start } = getAudioSegment();
  bgAudio.currentTime = start;
  bgAudio.play().then(() => {
    audioToggleBtn.textContent = 'Pause Audio';
  }).catch(() => {
    audioToggleBtn.textContent = 'Play Audio';
  });
}

function onScrubberPointerDown(e, mode) {
  e.preventDefault();
  e.stopPropagation();
  const { start, end } = getAudioSegment();
  dragMode = mode;
  dragStartX = e.clientX;
  dragInitialStartSec = start;
  dragInitialEndSec = end;
  window.addEventListener('pointermove', onScrubberPointerMove);
  window.addEventListener('pointerup', onScrubberPointerUp);
}

function onScrubberPointerMove(e) {
  if (!dragMode) return;
  const trackWidth = Math.max(1, waveformScrubber.clientWidth);
  const deltaX = e.clientX - dragStartX;
  const deltaSec = (deltaX / trackWidth) * audioTotalDuration;
  const segDuration = dragInitialEndSec - dragInitialStartSec;

  if (dragMode === 'move') {
    let nextStart = dragInitialStartSec + deltaSec;
    if (nextStart < 0) nextStart = 0;
    if (nextStart + segDuration > audioTotalDuration) {
      nextStart = Math.max(0, audioTotalDuration - segDuration);
    }
    setSegmentValues(nextStart, nextStart + segDuration);
  } else if (dragMode === 'left') {
    const maxStart = dragInitialEndSec - 1;
    const nextStart = Math.max(0, Math.min(maxStart, dragInitialStartSec + deltaSec));
    setSegmentValues(nextStart, dragInitialEndSec);
  } else if (dragMode === 'right') {
    const minEnd = dragInitialStartSec + 1;
    const nextEnd = Math.min(audioTotalDuration, Math.max(minEnd, dragInitialEndSec + deltaSec));
    setSegmentValues(dragInitialStartSec, nextEnd);
  }
}

function onScrubberPointerUp() {
  if (!dragMode) return;
  dragMode = null;
  window.removeEventListener('pointermove', onScrubberPointerMove);
  window.removeEventListener('pointerup', onScrubberPointerUp);
  if (!bgAudio.paused) {
    const { start } = getAudioSegment();
    bgAudio.currentTime = start;
  }
}

function resizeCanvas() {
  canvas.width = Math.max(1, reelFrame.clientWidth);
  canvas.height = Math.max(1, reelFrame.clientHeight);
  updateReadyStatusText();
  drawWaveform(currentBeatEnergy);
}

function createParticles(effect) {
  particles = [];
  const count = effect === 'rain' ? 75 : effect === 'stars' ? 65 : 28;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 6 + 3,
      speedY: effect === 'rain' ? Math.random() * 6 + 5 : Math.random() * 0.9 + 0.35,
      speedX: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.65 + 0.25,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      twinkle: Math.random() * Math.PI * 2
    });
  }
}

function drawHeartOnContext(targetCtx, x, y, size, color, alpha) {
  targetCtx.save();
  targetCtx.globalAlpha = alpha;
  targetCtx.fillStyle = color;
  targetCtx.translate(x, y);
  targetCtx.beginPath();
  targetCtx.moveTo(0, size * 0.3);
  targetCtx.bezierCurveTo(-size, -size * 0.5, -size * 1.1, size * 0.8, 0, size * 1.4);
  targetCtx.bezierCurveTo(size * 1.1, size * 0.8, size, -size * 0.5, 0, size * 0.3);
  targetCtx.fill();
  targetCtx.restore();
}

function renderParticlesOnContext(targetCtx, width, height, scale = 1) {
  if (!particleToggle.checked) return;

  particles.forEach((p) => {
    const px = p.x * scale;
    const py = p.y * scale;
    const pSize = p.size * scale;

    if (currentEffect === 'hearts') {
      drawHeartOnContext(targetCtx, px, py, pSize * 0.9, '#ffffff', p.opacity * 0.65);
    } else if (currentEffect === 'rain') {
      targetCtx.strokeStyle = `rgba(200, 225, 255, ${p.opacity * 0.5})`;
      targetCtx.lineWidth = 1.2 * scale;
      targetCtx.beginPath();
      targetCtx.moveTo(px, py);
      targetCtx.lineTo(px - 3 * scale, py + 16 * scale);
      targetCtx.stroke();
    } else if (currentEffect === 'bokeh') {
      targetCtx.beginPath();
      targetCtx.arc(px, py, pSize * 2.8, 0, Math.PI * 2);
      targetCtx.fillStyle = `rgba(255, 255, 255, ${p.opacity * 0.25})`;
      targetCtx.fill();
    } else if (currentEffect === 'fireflies') {
      const glow = (Math.sin(p.twinkle) + 1) / 2;
      targetCtx.beginPath();
      targetCtx.arc(px, py, pSize * 0.45, 0, Math.PI * 2);
      targetCtx.fillStyle = `rgba(253, 240, 138, ${glow * 0.9})`;
      targetCtx.shadowBlur = 14 * scale;
      targetCtx.shadowColor = '#fde047';
      targetCtx.fill();
      targetCtx.shadowBlur = 0;
    } else if (currentEffect === 'petals') {
      targetCtx.save();
      targetCtx.translate(px, py);
      targetCtx.rotate(p.angle);
      targetCtx.fillStyle = `rgba(255, 182, 193, ${p.opacity * 0.78})`;
      targetCtx.beginPath();
      targetCtx.ellipse(0, 0, pSize * 1.1, pSize * 0.55, 0, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    } else if (currentEffect === 'stars') {
      const alpha = (Math.sin(p.twinkle) + 1) * 0.45;
      targetCtx.beginPath();
      targetCtx.arc(px, py, pSize * 0.28, 0, Math.PI * 2);
      targetCtx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      targetCtx.fill();
    }
  });
}

function stepParticles() {
  particles.forEach((p) => {
    if (currentEffect === 'hearts') {
      p.y -= p.speedY;
      p.x += Math.sin(p.angle) * 0.4;
      p.angle += 0.02;
      if (p.y < -20) {
        p.y = canvas.height + 20;
        p.x = Math.random() * canvas.width;
      }
    } else if (currentEffect === 'rain') {
      p.y += p.speedY;
      p.x -= 0.8;
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * (canvas.width + 60);
      }
    } else if (currentEffect === 'bokeh') {
      p.y -= p.speedY * 0.6;
      p.x += p.speedX * 0.4;
      if (p.y < -40) {
        p.y = canvas.height + 40;
        p.x = Math.random() * canvas.width;
      }
    } else if (currentEffect === 'fireflies') {
      p.x += Math.cos(p.angle) * 0.5;
      p.y += Math.sin(p.angle) * 0.4;
      p.angle += p.spin * 1.4;
      p.twinkle += 0.05;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    } else if (currentEffect === 'petals') {
      p.y += p.speedY * 0.9;
      p.x += Math.sin(p.angle) * 0.7;
      p.angle += p.spin;
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    } else if (currentEffect === 'stars') {
      p.twinkle += 0.04;
    }
  });
}

function animateCanvas(now = 0) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!isPreviewPaused || isRecording) {
    stepParticles();
  }

  renderParticlesOnContext(ctx, canvas.width, canvas.height, 1);

  const energy = sampleBeatEnergy(now / 1000);
  drawWaveform(energy);

  requestAnimationFrame(animateCanvas);
}

function setActiveFont(fontValue) {
  currentFontValue = fontValue;
  const matched = fontOptions.find((f) => f.value === fontValue) || fontOptions[0];

  document.querySelectorAll('.font-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.font === matched.value);
  });

  activeFontLabel.textContent = matched.name;
  applyTypography();
}

function applyTypography() {
  const size = Number(fontSizeRange.value);
  fontSizeValue.textContent = size;
  quoteDisplay.style.fontFamily = currentFontValue;
  quoteDisplay.style.fontSize = `${size}px`;
  quoteDisplay.style.color = currentFontColor;
  authorDisplay.style.color = currentFontColor;
}

function buildFontStyleCards() {
  fontStyleGrid.innerHTML = '';
  fontOptions.forEach((font) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'font-chip';
    chip.dataset.font = font.value;
    chip.innerHTML = `
      <span class="font-chip-sample" style="font-family: ${font.value};">${font.sample}</span>
      <span class="font-chip-name">${font.name} · ${font.label}</span>
    `;
    chip.addEventListener('click', () => setActiveFont(font.value));
    fontStyleGrid.appendChild(chip);
  });
}

function buildGenreChips() {
  genreGrid.innerHTML = '';
  builtInGenres.forEach((genre) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'genre-chip';
    chip.dataset.genreId = genre.id;
    chip.textContent = genre.label;
    chip.addEventListener('click', () => selectBuiltInGenre(genre, true));
    genreGrid.appendChild(chip);
  });
}

function renderQuote() {
  if (typewriterTimer) {
    clearInterval(typewriterTimer);
    typewriterTimer = null;
  }

  applyTypography();

  const rawValue = quoteInput.value;
  const mode = textModeSelect.value;

  authorDisplay.textContent = authorInput.value.trim();
  quoteDisplay.innerHTML = '';

  if (!rawValue.length) {
    const p = document.createElement('p');
    p.className = 'static-line';
    p.textContent = 'Write something beautiful...';
    quoteDisplay.appendChild(p);
    return;
  }

  if (mode === 'exact') {
    const div = document.createElement('div');
    div.className = 'exact-text';
    div.textContent = rawValue;
    quoteDisplay.appendChild(div);
    return;
  }

  const lines = rawValue
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (mode === 'static') {
    lines.forEach((line) => {
      const p = document.createElement('p');
      p.className = 'static-line';
      p.textContent = line;
      quoteDisplay.appendChild(p);
    });
  } else if (mode === 'blur') {
    lines.forEach((line, index) => {
      const p = document.createElement('p');
      p.className = 'blur-line';
      p.textContent = line;
      p.style.animationDelay = `${index * 0.75}s`;
      quoteDisplay.appendChild(p);
    });
  } else if (mode === 'word') {
    let wordCounter = 0;
    lines.forEach((line) => {
      const p = document.createElement('p');
      line.split(/\s+/).forEach((word) => {
        const span = document.createElement('span');
        span.className = 'word-span';
        span.textContent = word;
        span.style.animationDelay = `${wordCounter * 0.22}s`;
        p.appendChild(span);
        wordCounter++;
      });
      quoteDisplay.appendChild(p);
    });
  } else {
    const fullText = lines.join('\n');
    let i = 0;
    const p = document.createElement('p');
    p.style.whiteSpace = 'pre-line';
    quoteDisplay.appendChild(p);

    typewriterTimer = setInterval(() => {
      p.textContent += fullText.charAt(i);
      i++;
      if (i >= fullText.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
      }
    }, 55);
  }
}

function selectTemplate(tpl) {
  document.querySelectorAll('.template-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.id === tpl.id);
  });

  currentThemeClass = tpl.themeClass;
  reelFrame.className = `reel-frame ${tpl.themeClass}`;
  currentEffect = tpl.effect;
  createParticles(currentEffect);

  quoteInput.value = tpl.quote;
  authorInput.value = tpl.author;
  fontSizeRange.value = tpl.fontSize;
  textModeSelect.value = tpl.mode;
  setActiveFont(tpl.font);
  setFontColorValue(
    tpl.textColor ||
      (themePalettes[tpl.themeClass] && themePalettes[tpl.themeClass].defaultText) ||
      '#ffffff'
  );
  renderQuote();
}

function buildTemplateCards() {
  templateGrid.innerHTML = '';
  templates.forEach((tpl) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `template-card ${tpl.themeClass}`;
    card.dataset.id = tpl.id;
    card.innerHTML = `
      <span class="template-badge">${tpl.badge}</span>
      <span class="template-card-preview" style="font-family: ${tpl.font}; color: ${tpl.textColor || '#ffffff'};">${tpl.quote.replace(/\n/g, ' ')}</span>
      <span class="template-card-title">${tpl.title}</span>
    `;
    card.addEventListener('click', () => selectTemplate(tpl));
    templateGrid.appendChild(card);
  });
}

function clearCustomBackground() {
  if (activeBgUrl) {
    URL.revokeObjectURL(activeBgUrl);
    activeBgUrl = null;
  }
  customBgImg.src = '';
  customBgVideo.pause();
  customBgVideo.removeAttribute('src');
  customBgVideo.load();
  customBgImg.classList.add('hidden');
  customBgVideo.classList.add('hidden');
  clearBgBtn.classList.add('hidden');
  bgUpload.value = '';
}

function drawExportFrame(expCtx, width, height, elapsedSec) {
  const palette = themePalettes[currentThemeClass] || themePalettes['theme-pastel'];
  const scale = width / Math.max(canvas.width, 1);
  const sidePad = Math.round(width * 0.075);

  const grad = expCtx.createLinearGradient(0, 0, width * 0.4, height);
  grad.addColorStop(0, palette.stops[0]);
  grad.addColorStop(0.5, palette.stops[1]);
  grad.addColorStop(1, palette.stops[2]);
  expCtx.fillStyle = grad;
  expCtx.fillRect(0, 0, width, height);

  if (!customBgImg.classList.contains('hidden') && customBgImg.complete && customBgImg.naturalWidth) {
    const imgRatio = customBgImg.naturalWidth / customBgImg.naturalHeight;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawW = height * imgRatio;
      offsetX = -(drawW - width) / 2;
    } else {
      drawH = width / imgRatio;
      offsetY = -(drawH - height) / 2;
    }
    expCtx.drawImage(customBgImg, offsetX, offsetY, drawW, drawH);
  } else if (!customBgVideo.classList.contains('hidden') && customBgVideo.readyState >= 2) {
    const vidRatio = customBgVideo.videoWidth / customBgVideo.videoHeight;
    const canvasRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (vidRatio > canvasRatio) {
      drawW = height * vidRatio;
      offsetX = -(drawW - width) / 2;
    } else {
      drawH = width / vidRatio;
      offsetY = -(drawH - height) / 2;
    }
    expCtx.drawImage(customBgVideo, offsetX, offsetY, drawW, drawH);
  }

  renderParticlesOnContext(expCtx, width, height, scale);

  const vig = expCtx.createRadialGradient(
    width * 0.5,
    height * 0.5,
    width * 0.22,
    width * 0.5,
    height * 0.5,
    height * 0.56
  );
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.45)');
  expCtx.fillStyle = vig;
  expCtx.fillRect(0, 0, width, height);

  const fontPx = Math.round(Number(fontSizeRange.value) * (width / 340));
  const mode = textModeSelect.value;
  const rawText = quoteInput.value.length ? quoteInput.value : 'Write something beautiful...';

  const isLeft = currentTextPosition.endsWith('left');
  const isRight = currentTextPosition.endsWith('right');
  const textX = isLeft ? sidePad : isRight ? width - sidePad : width * 0.5;
  const textAlign = isLeft ? 'left' : isRight ? 'right' : 'center';

  expCtx.save();
  expCtx.fillStyle = currentFontColor || palette.defaultText;
  expCtx.textAlign = textAlign;
  expCtx.textBaseline = 'middle';
  expCtx.font = `italic ${fontPx}px ${currentFontValue}`;
  expCtx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  expCtx.shadowBlur = 18;

  const linesToDraw =
    mode === 'exact'
      ? rawText.split('\n')
      : rawText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);

  const lineHeight = fontPx * 1.5;
  const totalBlockHeight = (linesToDraw.length - 1) * lineHeight;
  let anchorY = height * 0.5;
  if (currentTextPosition.startsWith('top')) {
    anchorY = height * 0.22 + totalBlockHeight * 0.5;
  } else if (currentTextPosition.startsWith('bottom')) {
    anchorY = height * 0.78 - totalBlockHeight * 0.5;
  }

  if (mode === 'typewriter') {
    const full = linesToDraw.join('\n');
    const visibleChars = Math.min(full.length, Math.floor(elapsedSec * 18));
    const shown = full.slice(0, visibleChars).split('\n');
    const startY = anchorY - ((shown.length - 1) * lineHeight) / 2;
    shown.forEach((line, idx) => {
      expCtx.fillText(line, textX, startY + idx * lineHeight, width - sidePad * 2);
    });
  } else {
    const startY = anchorY - totalBlockHeight / 2;
    linesToDraw.forEach((line, idx) => {
      let alpha = 1;
      if (mode === 'blur') {
        alpha = Math.min(1, Math.max(0, (elapsedSec - idx * 0.75) / 0.8));
      }
      expCtx.globalAlpha = alpha;
      expCtx.fillText(line, textX, startY + idx * lineHeight, width - sidePad * 2);
    });
  }

  const authorText = authorInput.value.trim();
  if (authorText) {
    expCtx.globalAlpha = 0.88;
    expCtx.font = `500 ${Math.round(fontPx * 0.55)}px 'Poppins', sans-serif`;
    const authorY = anchorY + totalBlockHeight / 2 + fontPx * 1.35;
    expCtx.fillText(authorText.toUpperCase(), textX, authorY, width - sidePad * 2);
  }

  expCtx.restore();
}

function getAudioTrackIfAvailable() {
  if (!bgAudio.src) return null;
  try {
    ensureAudioGraph();
    if (!audioDestNode && audioCtx && audioSourceNode) {
      audioDestNode = audioCtx.createMediaStreamDestination();
      (beatAnalyser || audioSourceNode).connect(audioDestNode);
    }
    const tracks = audioDestNode ? audioDestNode.stream.getAudioTracks() : [];
    return tracks.length > 0 ? tracks[0] : null;
  } catch (err) {
    return null;
  }
}

function triggerFileDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function stopRecording(shouldSave = true) {
  if (!isRecording) return;
  isRecording = false;
  clearInterval(recordTimerInterval);
  clearTimeout(recordAutoStopTimeout);

  recordBtn.textContent = 'Download Reel (MP4)';
  recordBtn.classList.remove('recording');
  recordStatus.classList.remove('recording');
  recordStatus.textContent = 'Saving reel...';

  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    if (!shouldSave) {
      recordedChunks = [];
    }
    mediaRecorder.stop();
  }
}

function startRecording() {
  if (isRecording) {
    stopRecording(true);
    return;
  }

  setPreviewPausedState(false);

  const mobileExport = isMobileViewport();
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = mobileExport ? 720 : 1080;
  exportCanvas.height = mobileExport ? 1280 : 1920;
  const expCtx = exportCanvas.getContext('2d');

  const stream = exportCanvas.captureStream(mobileExport ? 24 : 30);
  const audioTrack = getAudioTrackIfAvailable();
  if (audioTrack) {
    stream.addTrack(audioTrack);
  }

  const mp4Mimes = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4'];
  const webmMimes = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const nativeMp4Mime = mp4Mimes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
  const selectedMime = nativeMp4Mime || webmMimes.find((t) => MediaRecorder.isTypeSupported(t)) || '';

  try {
    mediaRecorder = selectedMime
      ? new MediaRecorder(stream, { mimeType: selectedMime })
      : new MediaRecorder(stream);
  } catch (err) {
    recordStatus.textContent = 'Recording not supported here';
    return;
  }

  recordedChunks = [];
  mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) {
      recordedChunks.push(e.data);
    }
  };

  mediaRecorder.onstop = () => {
    if (recordedChunks.length > 0) {
      const mime = mediaRecorder.mimeType || selectedMime || 'video/webm';
      const isMp4 = mime.includes('mp4');
      const ext = isMp4 ? 'mp4' : 'webm';
      const blob = new Blob(recordedChunks, { type: isMp4 ? 'video/mp4' : 'video/webm' });
      triggerFileDownload(blob, `lyrical-reel-${Date.now()}.${ext}`);
      recordStatus.textContent = isMp4 ? 'MP4 Downloaded!' : 'Downloaded (.webm)';
      setTimeout(() => {
        if (!isRecording) updateReadyStatusText();
      }, 2500);
    } else {
      updateReadyStatusText();
    }
  };

  renderQuote();
  playAudioSegmentFromStart();

  isRecording = true;
  recordStartTime = performance.now();
  const totalSec = getTargetReelSeconds();

  recordBtn.textContent = 'Stop & Download';
  recordBtn.classList.add('recording');
  recordStatus.classList.add('recording');
  recordStatus.textContent = `Exporting... 0.0s / ${totalSec.toFixed(1)}s`;

  mediaRecorder.start(250);

  let renderLoopId = null;
  const drawLoop = (now) => {
    if (!isRecording) {
      cancelAnimationFrame(renderLoopId);
      return;
    }
    const elapsedSec = (now - recordStartTime) / 1000;
    drawExportFrame(expCtx, exportCanvas.width, exportCanvas.height, elapsedSec);
    renderLoopId = requestAnimationFrame(drawLoop);
  };
  renderLoopId = requestAnimationFrame(drawLoop);

  recordTimerInterval = setInterval(() => {
    const elapsed = Math.min(totalSec, (performance.now() - recordStartTime) / 1000);
    recordStatus.textContent = `Exporting... ${elapsed.toFixed(1)}s / ${totalSec.toFixed(1)}s`;
  }, 200);

  recordAutoStopTimeout = setTimeout(() => {
    stopRecording(true);
  }, totalSec * 1000);
}

// Event listeners
if (positionGrid) {
  positionGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.pos-btn');
    if (!btn) return;
    setTextPosition(btn.dataset.pos);
  });
}

if (fontColorPicker) {
  fontColorPicker.addEventListener('input', (e) => {
    setFontColorValue(e.target.value);
  });
}

if (hueSpectrumRange) {
  hueSpectrumRange.addEventListener('input', (e) => {
    const hue = Number(e.target.value);
    setFontColorValue(hslToHex(hue, 90, 72));
  });
}

durationSelect.addEventListener('change', () => {
  updateReadyStatusText();
});

previewPlayPauseBtn.addEventListener('click', () => {
  setPreviewPausedState(!isPreviewPaused);
});

selectionBox.addEventListener('pointerdown', (e) => onScrubberPointerDown(e, 'move'));
handleLeft.addEventListener('pointerdown', (e) => onScrubberPointerDown(e, 'left'));
handleRight.addEventListener('pointerdown', (e) => onScrubberPointerDown(e, 'right'));

waveformScrubber.addEventListener('click', (e) => {
  if (dragMode || e.target === handleLeft || e.target === handleRight) return;
  const rect = waveformScrubber.getBoundingClientRect();
  const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
  const clickedSec = clickRatio * audioTotalDuration;
  const { start, end } = getAudioSegment();
  const segLen = end - start;
  const nextStart = Math.max(0, Math.min(audioTotalDuration - segLen, clickedSec - segLen / 2));
  setSegmentValues(nextStart, nextStart + segLen);
  if (!bgAudio.paused) {
    bgAudio.currentTime = nextStart;
  }
});

bgUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (activeBgUrl) {
    URL.revokeObjectURL(activeBgUrl);
  }
  activeBgUrl = URL.createObjectURL(file);

  customBgImg.classList.add('hidden');
  customBgVideo.classList.add('hidden');
  clearBgBtn.classList.remove('hidden');

  if (file.type.startsWith('video/')) {
    customBgVideo.src = activeBgUrl;
    customBgVideo.classList.remove('hidden');
    if (isPreviewPaused) {
      customBgVideo.pause();
    }
  } else {
    customBgImg.src = activeBgUrl;
    customBgImg.classList.remove('hidden');
  }
});

audioUpload.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (activeAudioUrl) {
    URL.revokeObjectURL(activeAudioUrl);
  }
  activeAudioUrl = URL.createObjectURL(file);
  isCustomUploadedAudio = true;

  document.querySelectorAll('.genre-chip').forEach((chip) => chip.classList.remove('active'));
  audioSourceBadge.textContent = 'Uploaded';
  audioFileName.textContent = file.name;
  clearAudioBtn.classList.remove('hidden');
  bgAudio.src = activeAudioUrl;

  file.arrayBuffer().then(extractWaveformFromBuffer).catch(() => {
    waveformBars = generateDefaultWaveformBars(64);
    drawWaveform(0);
  });
});

bgAudio.addEventListener('loadedmetadata', () => {
  if (Number.isFinite(bgAudio.duration) && bgAudio.duration > 0) {
    audioTotalDuration = Number(bgAudio.duration.toFixed(1));
    const defaultEnd = Math.min(audioTotalDuration, 15);
    setSegmentValues(0, defaultEnd > 0 ? defaultEnd : audioTotalDuration);
    if (isCustomUploadedAudio && !isPreviewPaused) {
      playAudioSegmentFromStart();
    }
  }
});

bgAudio.addEventListener('timeupdate', () => {
  if (!bgAudio.src) return;
  const { start, end } = getAudioSegment();
  if (bgAudio.currentTime < start - 0.05 || bgAudio.currentTime >= end - 0.03) {
    bgAudio.currentTime = start;
    if (!bgAudio.paused) {
      bgAudio.play().catch(() => {});
    }
  }
});

audioStartInput.addEventListener('change', () => {
  setSegmentValues(Number(audioStartInput.value), Number(audioEndInput.value));
  if (!bgAudio.paused) {
    const { start } = getAudioSegment();
    bgAudio.currentTime = start;
  }
});

audioEndInput.addEventListener('change', () => {
  setSegmentValues(Number(audioStartInput.value), Number(audioEndInput.value));
});

audioToggleBtn.addEventListener('click', () => {
  if (!bgAudio.src) return;
  ensureAudioGraph();
  if (bgAudio.paused) {
    const { start, end } = getAudioSegment();
    if (bgAudio.currentTime < start - 0.05 || bgAudio.currentTime >= end - 0.03) {
      bgAudio.currentTime = start;
    }
    bgAudio.play();
    audioToggleBtn.textContent = 'Pause Audio';
  } else {
    bgAudio.pause();
    audioToggleBtn.textContent = 'Play Audio';
  }
});

bgAudio.addEventListener('play', () => {
  enforceSelectionBounds();
  audioToggleBtn.textContent = 'Pause Audio';
});

bgAudio.addEventListener('pause', () => {
  audioToggleBtn.textContent = 'Play Audio';
  drawWaveform(0);
});

clearBgBtn.addEventListener('click', clearCustomBackground);
clearAudioBtn.addEventListener('click', () => selectBuiltInGenre(builtInGenres[0], true));

particleToggle.addEventListener('change', () => {
  if (particleToggle.checked) {
    createParticles(currentEffect);
  }
});
textModeSelect.addEventListener('change', renderQuote);
fontSizeRange.addEventListener('input', applyTypography);
quoteInput.addEventListener('input', renderQuote);
authorInput.addEventListener('input', () => {
  authorDisplay.textContent = authorInput.value.trim();
});
replayBtn.addEventListener('click', () => {
  setPreviewPausedState(false);
  renderQuote();
  playAudioSegmentFromStart();
});
recordBtn.addEventListener('click', startRecording);
window.addEventListener('resize', resizeCanvas);

if (typeof ResizeObserver !== 'undefined') {
  const frameObserver = new ResizeObserver(() => resizeCanvas());
  frameObserver.observe(reelFrame);
  frameObserver.observe(waveformScrubber);
}

resizeCanvas();
buildFontStyleCards();
buildFontColorSwatches();
buildGenreChips();
buildTemplateCards();
selectTemplate(templates[0]);
setTextPosition('center');
selectBuiltInGenre(builtInGenres[0], false);
updateReadyStatusText();
animateCanvas();