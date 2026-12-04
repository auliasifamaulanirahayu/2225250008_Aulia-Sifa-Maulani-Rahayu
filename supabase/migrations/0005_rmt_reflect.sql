-- =====================================================================
-- MATH-MISSION — migrasi 0005: refleksi RMT
-- Jalankan SETELAH 0001–0004.
--
-- Model pembelajaran Rigorous Mathematical Thinking (docs/RMT.md): setelah menyelesaikan soal, siswa mengisi
-- refleksi singkat (elemen "refleksi" pada Learning Activity). Refleksi dicatat sebagai percobaan tahap 'reflect':
--   answer_raw = '<fase tersulit>|<rencana>', mis. 'input|read'
--     fase tersulit: input | elaboration | output | none
--     rencana      : read | plan | check | ask
--   xp selalu 0 (clamp_attempt memberi 0 untuk tahap yang tidak terdaftar).
-- Baris ini ikut ekspor penelitian (research_export) dan bisa dianalisis guru/peneliti.
-- Sebelum migrasi ini dijalankan, baris 'reflect' ditolak server dan TETAP disimpan di HP (store/sync.js),
-- lalu terkirim otomatis setelah migrasi dijalankan.
-- =====================================================================

alter table public.attempts drop constraint if exists attempts_stage_check;
alter table public.attempts add constraint attempts_stage_check check (stage in
  ('understand','model','solve','check','interpret','explain','warmup','complete','bonus','lesson','challenge','reflect'));
