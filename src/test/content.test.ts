/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { OPENINGS, findOpening } from '../data/openings';
import { TIERS } from '../data/schema';
import { fenAfter, parseLine, sanToMove } from '../logic/pgn';
import { buildCheckpoint, buildExam } from '../logic/quiz';
import { MOTIVATIONS } from '../data/motivations';
import { WHY } from '../data/why';
import { motivation, setWhyIndex } from '../logic/motivation';
import { buildWhyIndex } from '../logic/whyIndex';

setWhyIndex(buildWhyIndex());

describe('opening content', () => {
  it('has unique opening and lesson ids', () => {
    const ids = OPENINGS.map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
    const lessonIds = OPENINGS.flatMap((o) => [...o.levels.flatMap((l) => l.lessons.map((x) => x.id)), ...(o.traps ?? []).map((t) => t.id)]);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
  });

  for (const o of OPENINGS) {
    describe(o.name, () => {
      it('has all four tiers in order', () => {
        expect(o.levels.map((l) => l.tier)).toEqual(TIERS);
      });

      it('has at least 15 lesson lines', () => {
        expect(o.levels.flatMap((l) => l.lessons).length).toBeGreaterThanOrEqual(15);
      });

      it('defining moves are legal', () => {
        expect(() => fenAfter(o.moves)).not.toThrow();
      });

      for (const level of o.levels) {
        it(`${level.tier}: lessons are legal and start with the opening moves`, () => {
          expect(level.lessons.length).toBeGreaterThanOrEqual(2);
          const prefix = parseLine(o.moves).map((p) => p.san);
          for (const lesson of level.lessons) {
            const plies = parseLine(lesson.line);
            expect(plies.length, lesson.id).toBeGreaterThan(prefix.length);
            expect(plies.slice(0, prefix.length).map((p) => p.san), lesson.id).toEqual(prefix);
            // The player's side should make the last move or have a note to end on.
            expect(plies.every((p) => p.note !== ''), lesson.id).toBe(true);
          }
        });

        it(`${level.tier}: quiz questions are valid`, () => {
          expect(level.quiz.length).toBeGreaterThanOrEqual(5);
          for (const q of level.quiz) {
            const fen = fenAfter(q.moves);
            if (q.type === 'move') {
              for (const a of q.answers) expect(sanToMove(fen, a), `${q.prompt} -> ${a}`).not.toBeNull();
            } else {
              expect(q.answer, q.prompt).toBeLessThan(q.options.length);
              expect(new Set(q.options).size, q.prompt).toBe(q.options.length);
            }
          }
        });

        it(`${level.tier}: checkpoint builds`, () => {
          expect(buildCheckpoint(o, level).length).toBeGreaterThanOrEqual(level.quiz.length);
        });
      }

      it('traps are legal and start with the opening moves', () => {
        const prefix = parseLine(o.moves).map((p) => p.san);
        for (const t of o.traps ?? []) {
          const plies = parseLine(t.line);
          expect(plies.slice(0, prefix.length).map((p) => p.san), t.id).toEqual(prefix);
          expect(['punish', 'avoid'], t.id).toContain(t.kind);
          expect(plies.every((p) => p.note !== ''), t.id).toBe(true);
        }
      });

      it('exam builds', () => {
        expect(buildExam(o).length).toBe(15);
      });
    });
  }
});

describe('move motivations', () => {
  it('are legal lines and can be looked up by position', () => {
    for (const [moves, text] of Object.entries(MOTIVATIONS)) {
      const plies = parseLine(moves);
      const last = plies[plies.length - 1];
      expect(motivation(last.before, last.san), moves).toBe(text);
    }
  });

  it('per-opening why-notes are legal lines', () => {
    for (const moves of Object.keys(WHY)) expect(() => parseLine(moves), moves).not.toThrow();
  });

  it('per-opening why-notes only explain your moves that the opening still plays', () => {
    // A note left over from a changed line would still show in Explore, praising a move the course dropped.
    const files = import.meta.glob<{ default: Record<string, string> }>('../data/why/*.ts', { eager: true });
    const pos = (fen: string, san: string) => `${fen.split(' ').slice(0, 3).join(' ')}|${san}`;
    const stale: string[] = [];
    for (const [path, mod] of Object.entries(files)) {
      const id = path.split('/').pop()!.replace('.ts', '');
      if (id === 'index') continue;
      const o = findOpening(id)!;
      expect(o, id).toBeDefined();
      const me = o.side === 'white' ? 'w' : 'b';
      const played = new Set<string>();
      for (const l of [...o.levels.flatMap((x) => x.lessons), ...(o.traps ?? [])])
        for (const p of parseLine(l.line)) if (p.color === me) played.add(pos(p.before, p.san));
      for (const moves of Object.keys(mod.default)) {
        const plies = parseLine(moves);
        const last = plies[plies.length - 1];
        if (!played.has(pos(last.before, last.san))) stale.push(`${id}: ${moves}`);
      }
    }
    expect(stale).toEqual([]);
  });

  it('why-notes in the main repertoire openings say more than one short phrase', () => {
    const files = import.meta.glob<{ default: Record<string, string> }>('../data/why/*.ts', { eager: true });
    const repertoire = ['london', 'queens-gambit', 'vs-englund', 'vs-indian', 'vs-old-benoni', 'vs-modern', 'vs-dutch', 'sicilian', 'vs-queens-pawn', 'vs-flank', 'vs-english'];
    const thin = repertoire.flatMap((id) =>
      Object.entries(files[`../data/why/${id}.ts`].default)
        .filter(([, note]) => note.length < 50)
        .map(([moves]) => `${id}: ${moves}`),
    );
    expect(thin).toEqual([]);
  });

  it('every move of yours in a lesson or trap is explained', () => {
    for (const o of OPENINGS) {
      const me = o.side === 'white' ? 'w' : 'b';
      for (const l of [...o.levels.flatMap((x) => x.lessons), ...(o.traps ?? [])]) {
        for (const p of parseLine(l.line)) {
          if (p.color === me) expect(p.note || motivation(p.before, p.san), `${l.id}: ${p.san}`).toBeTruthy();
        }
      }
    }
  });

  it('has traps for the main repertoire openings', () => {
    const withTraps = OPENINGS.filter((o) => o.traps?.length).map((o) => o.id);
    for (const id of ['queens-gambit', 'vs-englund', 'london', 'sicilian', 'vs-indian']) expect(withTraps).toContain(id);
  });
});
