import { describe, it, expect } from 'vitest';
import {
  STAGE_RMT,
  PHASES,
  phaseOf,
  stageTag,
  phaseErrorRates,
  weakestPhase,
  MEDIATION,
  isTrialAndError,
  GUESS_GAP_MS,
  pausePrompt,
  PAUSE_PROMPT,
  encodeReflection,
  decodeReflection,
  hardestPhase,
  addJournal,
} from '../src/engine/rmt.js';
import { WORLDS } from '../src/content.js';

describe('RMT: pemetaan tahap → fase kognitif', () => {
  it('Pahami = Input, Modelkan/Selesaikan = Elaborasi, Periksa/Tafsirkan/Jelaskan = Output', () => {
    expect(phaseOf('understand')).toBe('input');
    expect(phaseOf('model')).toBe('elaboration');
    expect(phaseOf('solve')).toBe('elaboration');
    expect(phaseOf('check')).toBe('output');
    expect(phaseOf('interpret')).toBe('output');
    expect(phaseOf('explain')).toBe('output');
    expect(phaseOf('warmup')).toBeNull();
  });
  it('siklus penyelidikan: Representasi → Manipulasi → Validasi', () => {
    expect(STAGE_RMT.model.activity).toBe('Representasi');
    expect(STAGE_RMT.solve.activity).toBe('Manipulasi');
    expect(STAGE_RMT.check.activity).toBe('Validasi');
  });
  it('label tahap', () => {
    expect(stageTag('understand')).toBe('Fase Input · Analisis tugas');
    expect(stageTag('nope')).toBe('');
  });
  it('setiap fase punya saran mediasi dan pertanyaan berhenti sejenak (≤ 2 kalimat)', () => {
    for (const k of Object.keys(PHASES)) {
      expect(MEDIATION[k]).toBeTruthy();
      expect(PAUSE_PROMPT[k].split(/[.?!](\s|$)/).filter((x) => x && x.trim()).length).toBeLessThanOrEqual(2);
    }
    expect(pausePrompt('understand')).toBe(PAUSE_PROMPT.input);
    expect(pausePrompt('unknown')).toBe(PAUSE_PROMPT.elaboration);
  });
});

describe('RMT: diagnosis guru', () => {
  it('rata-rata tingkat kesalahan per fase', () => {
    const r = phaseErrorRates({ understand: 0.1, model: 0.2, solve: 0.4, check: 0.05 });
    expect(r.input).toBeCloseTo(0.1);
    expect(r.elaboration).toBeCloseTo(0.3);
    expect(r.output).toBeCloseTo(0.05);
    expect(weakestPhase(r)).toBe('elaboration');
  });
  it('tanpa data → null', () => {
    const r = phaseErrorRates({});
    expect(r).toEqual({ input: null, elaboration: null, output: null });
    expect(weakestPhase(r)).toBeNull();
    expect(weakestPhase({ input: 0, elaboration: 0, output: null })).toBeNull();
  });
});

describe('RMT: deteksi coba-coba', () => {
  it('dua jawaban salah cepat berturut-turut', () => {
    expect(isTrialAndError([])).toBe(false);
    expect(isTrialAndError([2000])).toBe(false);
    expect(isTrialAndError([2000, 3000])).toBe(true);
    expect(isTrialAndError([20000, 3000])).toBe(false);
    expect(isTrialAndError([20000, 3000, 1000])).toBe(true);
    expect(isTrialAndError([1000, GUESS_GAP_MS])).toBe(false);
  });
});

describe('RMT: refleksi & jurnal', () => {
  it('encode/decode', () => {
    expect(encodeReflection('input', 'read')).toBe('input|read');
    expect(decodeReflection('output|check')).toEqual({ hard: 'output', next: 'check' });
    expect(decodeReflection('x|y')).toBeNull();
    expect(() => encodeReflection('x', 'read')).toThrow();
  });
  it('fase yang paling banyak dicoba ulang', () => {
    expect(hardestPhase({ understand: { attempts: 1 }, solve: { attempts: 3 }, check: { attempts: 2 } })).toBe('elaboration');
    expect(hardestPhase({ understand: { attempts: 1 }, solve: { attempts: 1 } })).toBeNull();
    expect(hardestPhase({ understand: { attempts: 4, given: true }, check: { attempts: 2 } })).toBe('output');
  });
  it('jurnal: terbaru di depan, dibatasi', () => {
    let j = [];
    for (let i = 0; i < 35; i++) j = addJournal(j, { i });
    expect(j).toHaveLength(30);
    expect(j[0].i).toBe(34);
    expect(addJournal(undefined, { a: 1 })).toEqual([{ a: 1 }]);
  });
});

describe('RMT: MLE di setiap misi', () => {
  it('tujuan (intensionalitas), makna, dan aturan umum (transendensi) ada', () => {
    expect(WORLDS).toHaveLength(7);
    for (const w of WORLDS) {
      expect(w.goal.length, w.title).toBeGreaterThan(0);
      expect(w.meaning, w.title).toBeTruthy();
      expect(w.principle, w.title).toBeTruthy();
    }
  });
  it('aturan umum Mission 01–05 tidak mengajarkan "pindah ruas" (aturan pedagogis 2)', () => {
    for (const w of WORLDS.filter((x) => x.world < 6)) expect(/pindah ruas/i.test(w.principle + w.meaning), w.title).toBe(false);
  });
});
