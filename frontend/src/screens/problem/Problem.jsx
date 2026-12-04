// Layar soal: satu tahap per layar (FR-05) — Pahami → Modelkan → Selesaikan → Periksa (→ Tafsirkan) → Jelaskan.
// RMT: tiap tahap diberi label fase kognitif (Input/Elaborasi/Output); jawaban salah yang cepat berturut-turut
// (coba-coba) memunculkan pertanyaan mediasi "berhenti sejenak" (engine/rmt.js).

import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { PROBLEMS, worldOf, TYPE_LABEL } from '../../content.js';
import { parseEquation, nextStep, explainStep } from '../../engine/equation.js';
import { Fraction } from '../../engine/fraction.js';
import { recordAttempt, finishProblem, xpForStage } from '../../game.js';
import { Screen, Sheet, EmptyState, Feedback } from '../../components/ui.jsx';
import { stageTag, isTrialAndError, pausePrompt } from '../../engine/rmt.js';
import { TutorChat } from '../../components/TutorChat.jsx';
import { sfx } from '../../sound.js';
import { STAGES } from './stages.jsx';

const STAGE_LABEL = {
  worked: 'Contoh',
  understand: 'Pahami',
  model: 'Modelkan',
  solve: 'Selesaikan',
  check: 'Periksa',
  interpret: 'Tafsirkan',
  explain: 'Jelaskan',
};

export function stagesFor(p) {
  switch (p.type) {
    case 'worked':
      return ['worked', 'explain'];
    case 'translate':
      return ['model', 'solve', 'check', 'explain'];
    case 'story':
      return ['understand', 'model', 'solve', 'check', 'explain'];
    case 'literacy':
      return ['understand', 'model', 'solve', 'check', 'interpret', 'explain'];
    case 'faded':
      return p.story ? ['understand', 'model', 'solve', 'check', 'explain'] : ['solve', 'check', 'explain'];
    default:
      return ['solve', 'check', 'explain'];
  }
}

function hintsFor(name, p, eq) {
  switch (name) {
    case 'understand':
      return [
        'Angka apa saja yang tertulis di cerita? Itulah yang diketahui.',
        'Kalimat mana yang dimulai dengan "Berapa"? Di situlah yang ditanya.',
        'Baca satu kalimat, cari angkanya, lalu ulangi untuk kalimat berikutnya.',
      ];
    case 'model':
      return [p.hints[0], p.hints[1], 'Cek: ganti x dengan bilangan yang masuk akal. Apakah persamaan cocok dengan cerita?'];
    case 'solve': {
      let dyn = 'x sudah sendirian. Ketuk Lanjut.';
      try {
        const s = nextStep(eq);
        if (s) dyn = `Coba ini: ${explainStep(s)}`;
      } catch {
        /* abaikan */
      }
      return ['Apa tujuan kita? Membuat x sendirian di satu ruas.', dyn, p.hints[2]];
    }
    case 'check':
      return [
        'Ganti setiap x dengan jawabanmu. Berapa hasil ruas kirinya?',
        'Kerjakan perkalian dan pembagian dulu, baru penjumlahan dan pengurangan.',
        'Jika ruas kiri dan kanan hasilnya sama, jawabanmu benar.',
      ];
    case 'interpret':
      return ['Pakai jawaban yang sudah kamu temukan.', 'Bandingkan atau hitung selisih angkanya.', 'Pikirkan artinya di kehidupan nyata.'];
    default:
      return [
        'Ingat langkah yang kamu lakukan di tahap Selesaikan.',
        'Langkah yang benar selalu dilakukan pada KEDUA ruas.',
        // "pindah ruas" baru dikenalkan sebagai jalan pintas mulai Mission 06 (CLAUDE.md aturan 2)
        p.world >= 6
          ? 'Pindah ruas = mengubah tanda, karena kita menambah atau mengurangi kedua ruas.'
          : 'Pilih alasan yang menyebut operasi pada kedua ruas.',
      ];
  }
}

export default function Problem() {
  const { id } = useParams();
  const [sp] = useSearchParams();
  const p = PROBLEMS.get(id);
  if (!p) {
    return (
      <Screen>
        <EmptyState title="Soal tidak ditemukan" text="Kembali ke peta untuk memilih soal lain.">
          <Link className="btn" to="/map">
            Ke Peta
          </Link>
        </EmptyState>
      </Screen>
    );
  }
  return <ProblemRunner key={id} p={p} mission={sp.get('m')} />;
}

function ProblemRunner({ p, mission }) {
  const navigate = useNavigate();
  const world = worldOf(p.world);
  const stages = useMemo(() => stagesFor(p), [p]);
  const given = useMemo(() => new Set(p.given_stages || []), [p]);
  const original = useMemo(() => parseEquation(p.equation), [p]);
  const answer = useMemo(() => Fraction.from(p.solve.answer), [p]);
  const run = useRef({ problem: p, hintsUsed: 0, stages: {}, misconceptions: new Set(), startedAt: Date.now() });
  const cur = useRef({ attempts: 0, firstTry: true, start: Date.now(), lastAt: Date.now(), wrongGaps: [], paused: false });
  const currentEq = useRef(original);
  const busy = useRef(false);
  const [idx, setIdx] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const [tutor, setTutor] = useState(null); // {attempted} saat lembar AI Tutor terbuka
  const [hintLevel, setHintLevel] = useState(0);
  const [pause, setPause] = useState(null); // pertanyaan mediasi saat terdeteksi coba-coba
  const name = stages[idx];
  const isGiven = given.has(name);

  useEffect(() => {
    cur.current = { attempts: 0, firstTry: true, start: Date.now(), lastAt: Date.now(), wrongGaps: [], paused: false };
    busy.current = false;
    setHintLevel(0);
    setPause(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [idx]);

  async function fail({ answer: ans = '', misconception = null } = {}) {
    cur.current.attempts++;
    cur.current.firstTry = false;
    const now = Date.now();
    cur.current.wrongGaps.push(now - cur.current.lastAt);
    cur.current.lastAt = now;
    // sekali per tahap: ajak berhenti sejenak bila menjawab salah cepat berturut-turut (RMT: hindari coba-coba)
    if (!cur.current.paused && isTrialAndError(cur.current.wrongGaps)) {
      cur.current.paused = true;
      setPause(pausePrompt(name));
    }
    if (misconception) run.current.misconceptions.add(misconception);
    sfx.soft();
    await recordAttempt({
      problemId: p.id,
      world: p.world,
      stage: name,
      correct: false,
      misconception,
      hintsUsed: run.current.hintsUsed,
      attemptNo: cur.current.attempts,
      durationMs: Date.now() - cur.current.start,
      answer: ans,
    });
  }

  async function complete({ answer: ans = '' } = {}) {
    if (busy.current) return; // cegah ketukan ganda
    busy.current = true;
    const noXp = isGiven || name === 'worked';
    const xp = noXp ? 0 : xpForStage(p.id, name);
    cur.current.attempts++;
    run.current.stages[name] = { firstTry: cur.current.firstTry, attempts: cur.current.attempts, xp, given: noXp };
    if (!noXp) {
      await recordAttempt({
        problemId: p.id,
        world: p.world,
        stage: name,
        correct: true,
        hintsUsed: run.current.hintsUsed,
        attemptNo: cur.current.attempts,
        durationMs: Date.now() - cur.current.start,
        answer: ans,
        xp,
      });
    }
    sfx.good();
    if (idx + 1 >= stages.length) {
      await finishProblem(run.current);
      navigate('/result');
    } else setIdx((i) => i + 1);
  }

  const ctx = {
    p,
    original,
    answer,
    isStory: !!p.understand,
    complete,
    fail,
    currentEq,
    cur,
    hintsUsed: () => run.current.hintsUsed,
  };
  const Stage = STAGES[name];
  const hints = hintsFor(name, p, currentEq.current);
  const openHint = () => {
    if (hintLevel === 0) {
      setHintLevel(1);
      run.current.hintsUsed++;
    }
    setHintOpen(true);
  };

  return (
    <Screen className="problem">
      <header className="problem-head" style={{ '--world': world.color }}>
        <Link className="icon-btn" to={mission ? '/home' : `/world/${p.world}`} aria-label="Kembali">
          ←
        </Link>
        <div className="ph-title">
          <small>{mission === 'main' ? 'Misi Utama' : mission === 'team' ? 'Tantangan Tim' : world.title}</small>
          <strong>{TYPE_LABEL[p.type]}</strong>
        </div>
        <div className="flex gap-2">
          {name !== 'worked' && (
            <button
              type="button"
              className="icon-btn"
              aria-label="Tanya AI Tutor"
              onClick={() => setTutor({ attempted: idx > 0 || cur.current.attempts > 0 })}
            >
              🤖
            </button>
          )}
          {name !== 'worked' && !isGiven ? (
            <button type="button" className="icon-btn hint-btn" aria-label="Petunjuk" onClick={openHint}>
              💡
            </button>
          ) : (
            <span className="icon-btn" aria-hidden="true" />
          )}
        </div>
      </header>
      <ol className="stage-dots" aria-label="Tahap soal">
        {stages.map((s, i) => (
          <li key={s} className={i < idx ? 'done' : i === idx ? 'current' : ''} aria-current={i === idx ? 'step' : undefined}>
            <span className="dot">{i < idx ? '✓' : i + 1}</span>
            <span className="dot-label">{STAGE_LABEL[s]}</span>
          </li>
        ))}
      </ol>
      {name !== 'worked' && <p className="mt-1 mb-0 text-center text-xs font-bold tracking-wide text-muted">🧠 {stageTag(name)}</p>}
      {pause && <Feedback kind="info">{pause}</Feedback>}
      <main className="stage-body">
        <Stage key={idx} ctx={ctx} isGiven={isGiven} />
      </main>
      {tutor && (
        <Sheet title="🤖 Tanya Kak Orbit" onClose={() => setTutor(null)}>
          <TutorChat
            problem={p}
            stage={STAGE_LABEL[name]}
            hints={hints}
            attempted={tutor.attempted}
            onFullSolution={() => {
              // pembahasan lengkap: soal tetap bisa diselesaikan, tapi tanpa bintang penuh & tanpa bonus "tanpa petunjuk"
              run.current.hintsUsed += 3;
              run.current.tutorFull = true;
            }}
          />
        </Sheet>
      )}
      {hintOpen && (
        <Sheet title="💡 Petunjuk" onClose={() => setHintOpen(false)}>
          <div className="hint-list">
            {hints.slice(0, hintLevel).map((t, i) => (
              <div className="hint" key={i}>
                <strong>Petunjuk {i + 1}</strong>
                <p>{t}</p>
              </div>
            ))}
            {hintLevel < hints.length ? (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setHintLevel((l) => l + 1);
                  run.current.hintsUsed++;
                }}
              >
                Petunjuk berikutnya ({hintLevel + 1}/3)
              </button>
            ) : (
              <p className="muted">Itu petunjuk terakhir. Kamu pasti bisa!</p>
            )}
          </div>
        </Sheet>
      )}
    </Screen>
  );
}
