// Model Rigorous Mathematical Thinking (RMT; Kinard & Kozulin) — logika murni (tanpa React/DOM/jaringan).
// Lihat docs/RMT.md dan docs/LEARNING_DESIGN.md §2.
//  - Fase fungsi kognitif Feuerstein: Input → Elaborasi → Output.
//  - Siklus penyelidikan matematika: Representasi → Manipulasi → Validasi.
//  - Deteksi perilaku coba-coba (trial-and-error) agar siswa dimediasi untuk berhenti dan berpikir.
//  - Refleksi (elemen ketiga Learning Activity) untuk jurnal belajar siswa.

export const PHASES = {
  input: { name: 'Input', label: 'Mengumpulkan informasi' },
  elaboration: { name: 'Elaborasi', label: 'Mengolah informasi' },
  output: { name: 'Output', label: 'Menyampaikan hasil' },
};
export const PHASE_KEYS = Object.keys(PHASES);

/** Tahap soal → fase kognitif dan aktivitas RMT. */
export const STAGE_RMT = {
  worked: { phase: 'input', activity: 'Mengamati contoh' },
  understand: { phase: 'input', activity: 'Analisis tugas' },
  model: { phase: 'elaboration', activity: 'Representasi' },
  solve: { phase: 'elaboration', activity: 'Manipulasi' },
  check: { phase: 'output', activity: 'Validasi' },
  interpret: { phase: 'output', activity: 'Validasi makna' },
  explain: { phase: 'output', activity: 'Bahasa matematika' },
};

export const phaseOf = (stage) => STAGE_RMT[stage]?.phase ?? null;

/** Label pendek untuk layar soal, mis. "Fase Input · Analisis tugas". */
export function stageTag(stage) {
  const r = STAGE_RMT[stage];
  return r ? `Fase ${PHASES[r.phase].name} · ${r.activity}` : '';
}

/**
 * Tingkat kesalahan per tahap ({understand: 0.2, ...}) → per fase (rata-rata tahap yang ada datanya).
 * Fase tanpa data bernilai null.
 */
export function phaseErrorRates(stageRates = {}) {
  const out = {};
  for (const ph of PHASE_KEYS) {
    const vals = Object.entries(stageRates)
      .filter(([st, v]) => phaseOf(st) === ph && typeof v === 'number' && Number.isFinite(v))
      .map(([, v]) => v);
    out[ph] = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  }
  return out;
}

/** Fase dengan kesalahan tertinggi (null bila tidak ada kesalahan sama sekali). */
export function weakestPhase(rates) {
  let best = null;
  for (const ph of PHASE_KEYS) {
    const v = rates?.[ph];
    if (typeof v === 'number' && v > 0 && (best === null || v > rates[best])) best = ph;
  }
  return best;
}

/** Saran mediasi untuk guru (MLE) per fase yang lemah. */
export const MEDIATION = {
  input:
    'Siswa kesulitan mengumpulkan informasi. Ajak membaca per kalimat, menandai yang diketahui dan ditanya, lalu menyebutkannya dengan kata sendiri.',
  elaboration:
    'Siswa kesulitan mengolah informasi. Ajak merencanakan langkah sebelum menghitung dan menjelaskan alasan setiap operasi pada kedua ruas.',
  output:
    'Siswa kesulitan menyampaikan dan memeriksa hasil. Biasakan substitusi, menilai kewajaran jawaban, dan menjelaskan dengan bahasa matematika yang tepat.',
};

// ---------------------------------------------------------------- perilaku coba-coba
/** Jeda (ms) antar-jawaban salah yang dianggap menebak tanpa berpikir. */
export const GUESS_GAP_MS = 8000;
/** Jumlah jawaban salah cepat berturut-turut sebelum siswa diajak berhenti sejenak. */
export const GUESS_STREAK = 2;

/**
 * @param gaps jeda (ms) sebelum setiap jawaban SALAH berturut-turut pada tahap ini, urut waktu.
 * @returns true bila jawaban salah terakhir semuanya diberikan sangat cepat (indikasi coba-coba).
 */
export function isTrialAndError(gaps = []) {
  if (gaps.length < GUESS_STREAK) return false;
  return gaps.slice(-GUESS_STREAK).every((g) => g < GUESS_GAP_MS);
}

/** Pertanyaan mediasi saat terdeteksi coba-coba (maks. 2 kalimat, tidak menyalahkan). */
export const PAUSE_PROMPT = {
  input: 'Yuk, berhenti sejenak. Baca lagi: angka apa yang diketahui dan apa yang ditanya?',
  elaboration: 'Yuk, berhenti sejenak. Sebelum mengetuk, apa tujuan langkah ini dan operasi apa yang cocok?',
  output: 'Yuk, berhenti sejenak. Hitung pelan-pelan, lalu pikirkan alasan yang bisa kamu jelaskan ke teman.',
};

export const pausePrompt = (stage) => PAUSE_PROMPT[phaseOf(stage) || 'elaboration'];

// ---------------------------------------------------------------- refleksi & jurnal
export const REFLECT_HARD = [
  { id: 'input', text: 'Memahami informasi di soal' },
  { id: 'elaboration', text: 'Menyusun dan menyelesaikan persamaan' },
  { id: 'output', text: 'Memeriksa dan menjelaskan jawaban' },
  { id: 'none', text: 'Semuanya lancar' },
];

export const REFLECT_NEXT = [
  { id: 'read', text: 'Membaca soal lebih teliti' },
  { id: 'plan', text: 'Merencanakan langkah sebelum menghitung' },
  { id: 'check', text: 'Selalu memeriksa dengan substitusi' },
  { id: 'ask', text: 'Bertanya ke teman, guru, atau tutor' },
];

const textOf = (list, id) => list.find((o) => o.id === id)?.text ?? null;
export const reflectHardText = (id) => textOf(REFLECT_HARD, id);
export const reflectNextText = (id) => textOf(REFLECT_NEXT, id);

/** Jawaban refleksi untuk dicatat ("input|plan"). */
export function encodeReflection(hard, next) {
  if (!reflectHardText(hard) || !reflectNextText(next)) throw new Error('Pilihan refleksi tidak dikenal');
  return `${hard}|${next}`;
}

export function decodeReflection(s) {
  const [hard, next] = String(s || '').split('|');
  return reflectHardText(hard) && reflectNextText(next) ? { hard, next } : null;
}

/**
 * Data pengerjaan siswa → fase yang paling banyak dicoba ulang (umpan balik metakognitif).
 * @param stages {[stageName]: {attempts, given}} dari run.stages
 * @returns kunci fase atau null bila semua tahap benar di percobaan pertama.
 */
export function hardestPhase(stages = {}) {
  const extra = {};
  for (const [st, s] of Object.entries(stages)) {
    const ph = phaseOf(st);
    if (!ph || s.given) continue;
    extra[ph] = (extra[ph] || 0) + Math.max(0, (s.attempts || 1) - 1);
  }
  let best = null;
  for (const ph of PHASE_KEYS) if ((extra[ph] || 0) > 0 && (best === null || extra[ph] > extra[best])) best = ph;
  return best;
}

/** Tambahkan entri jurnal (terbaru di depan), maksimal `max` entri. */
export function addJournal(journal = [], entry, max = 30) {
  return [entry, ...journal].slice(0, max);
}
