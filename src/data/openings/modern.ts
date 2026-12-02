import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const modern: Opening = {
  id: 'modern',
  name: 'Modern Defence (1...g6)',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'B06',
  moves: '1. e4 g6',
  difficulty: 2,
  summary:
    'Fianchetto first and decide later. Your setup: ...g6, ...Bg7, ...d6, then ...a6 and ...b5 on the queenside (or ...c6/...d5) — flexible and hard for White to prepare against.',
  ideas: [
    'The g7-bishop pressures d4 and the long diagonal',
    '...a6 and ...b5 gain queenside space and prepare ...Bb7 against e4',
    'Strike the centre later with ...c5, ...e5 or ...d5',
    'Against Bc4/Qf3 tricks, cover f7 with ...e6 before grabbing space',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'mod-b1',
          title: 'vs the 150 Attack (Be3 + Qd2)',
          intro: 'White prepares Bh6 and h4. Expand on the queenside and meet h4 with ...h5.',
          line: `1. e4 g6 {The Modern.} 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 {Prepares ...b5.} 5. Qd2 Nd7 6. f3 b5 7. h4 h5 {Stop h5 in its tracks.} 8. Nh3 Bb7`,
          summary: 'vs 150 Attack: ...a6, ...Nd7, ...b5, ...h5, ...Bb7.',
        },
        {
          id: 'mod-b2',
          title: 'vs the Classical (Nf3 + Be2)',
          intro: 'Against quiet development, ...a6 is useful — but don’t rush ...b5 while a4 can hit it. Develop and challenge the centre first.',
          line: `1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. Be2 a6 5. O-O Nf6 {Develop first: 5...b5?! 6.a4! hits the b5-pawn and Black's queenside falls apart.} 6. Nc3 O-O {King to safety before choosing a central break.} 7. Re1 Nc6 {Pressure on d4.} 8. d5 Ne5 {The knight jumps to the centre, out of attack.} 9. Nxe5 dxe5 {Black gets e5 for the g7-bishop's partner and a solid centre.}`,
          summary: 'Versus Nf3 + Be2: ...a6, ...Nf6, ...O-O and ...Nc6 pressure d4. Keep ...b5 for when a4 is no longer a strong reply.',
        },
        {
          id: 'mod-b3',
          title: 'vs 2.Bc4 (your most common line)',
          intro: 'White aims at f7. Expand with ...a6/...b5 and push the bishop back.',
          line: `1. e4 g6 2. Bc4 Bg7 3. Nf3 a6 {Prepares ...b5 with tempo.} 4. d4 b5 5. Bb3 d6 6. O-O Nf6 7. Re1 Bb7 {Pressure on e4.}`,
          summary: 'Against Bc4: ...a6 and ...b5 chase the bishop; ...Bb7 hits e4.',
        },
        {
          id: 'mod-b4',
          title: 'vs 2.Nf3 and Bd3',
          intro: 'A flexible White setup. Same plan: ...a6, ...b5, ...Bb7.',
          line: `1. e4 g6 2. Nf3 Bg7 3. d4 a6 4. Bd3 b5 5. O-O Bb7 6. c3 d6 7. a4 Nd7`,
          summary: '...a6/...b5/...Bb7/...Nd7: the Tiger’s Modern setup.',
        },
      ],
      quiz: [
        mv('1. e4', 'Play the Modern.', 'g6', '1...g6.'),
        mv('1. e4 g6 2. d4', 'Fianchetto.', 'Bg7', '2...Bg7.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3', 'Prepare queenside expansion.', ['a6', 'c6', 'Nf6'], '4...a6.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. f3 b5 7. h4', 'Stop the h-pawn.', ['h5', 'h6'], '7...h5.'),
        mv('1. e4 g6 2. Bc4 Bg7 3. Nf3 a6 4. d4', 'Chase the bishop.', ['b5', 'd6', 'e6'], '4...b5.'),
        ch('idea', '1. e4 g6 2. Nf3 Bg7 3. d4 a6 4. Bd3 b5 5. O-O Bb7', 'What does ...Bb7 target?', ['The e4-pawn', 'The h1-rook', 'The a2-pawn', 'The f3-knight only'], 0, 'Both bishops point at the centre; e4 is the target.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'mod-i1',
          title: 'vs 3.c3',
          intro: 'White builds a pawn centre with c3. Strike with ...c5 and ...Nd5 ideas.',
          line: `1. e4 g6 2. d4 Bg7 3. c3 d6 4. f4 Nf6 5. Bd3 O-O 6. Nf3 c5 7. dxc5 Nbd7! {Develop instead of recapturing: after cxd6 exd6, Black's pieces get e5 and c5, and e4 is weak.} 8. cxd6 exd6 {Recapture toward the centre: the d6-pawn controls e5 and c5.} 9. O-O Nc5 {Hit d3 and e4: Black has more than enough for the pawn.}`,
          summary: 'Against c3 + f4, ...c5 and piece play against e4 hit the overextended centre.',
        },
        {
          id: 'mod-i2',
          title: 'Gurgenidze: ...c6 and ...d5',
          intro: 'A solid alternative: a Caro-Kann-like ...c6/...d5 break.',
          line: `1. e4 g6 2. d4 Bg7 3. Nc3 c6 4. f4 d5 5. e5 h5 6. Nf3 Bg4 {The bishop gets out before ...e6.}`,
          summary: 'Gurgenidze: ...c6, ...d5, ...h5 and ...Bg4.',
        },
        {
          id: 'mod-i3',
          title: 'vs the Austrian (f4)',
          intro: 'Develop the knight, castle and hit back with ...c5.',
          line: `1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f4 Nf6 5. Nf3 O-O 6. Bd3 Na6 7. O-O c5 8. d5 Rb8 {...b5 next.}`,
          summary: 'Austrian: ...Nf6, ...O-O, ...Na6, ...c5 and ...b5.',
        },
        {
          id: 'mod-i4',
          title: 'vs the early Qf3',
          intro: 'Bc4 + Qf3 hits f7. Block with ...e6 and develop the knight to e7, not f6.',
          line: `1. e4 g6 2. Bc4 Bg7 3. Qf3 e6 {f7 is safe.} 4. Ne2 Ne7 {Not ...Nf6 into e5.} 5. d4 d5 6. exd5 exd5 7. Bb3 O-O`,
          summary: 'Against Qf3: ...e6 and ...Ne7 — never ...Nf6 when e5 forks.',
        },
      ],
      quiz: [
        mv('1. e4 g6 2. d4 Bg7 3. c3 d6 4. f4 Nf6 5. Bd3 O-O 6. Nf3', 'Hit the centre.', ['c5', 'Nbd7', 'Bg4'], '6...c5.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 c6 4. f4', 'Strike the centre.', ['d5', 'd6'], '4...d5.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f4', 'Develop.', ['Nf6', 'a6', 'c6'], '4...Nf6.'),
        mv('1. e4 g6 2. Bc4 Bg7 3. Qf3', 'Defend f7.', ['e6', 'Nh6'], '3...e6.'),
        ch('mistake', '1. e4 g6 2. Bc4 Bg7 3. Qf3', 'Why is 3...Nf6 risky here?', ['4.e5 hits the knight and the f7 pin makes it awkward', 'It is illegal', 'It hangs the g7-bishop', 'Nothing — it’s best'], 0, '4.e5 wins time or material.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'mod-a1',
          title: '150 Attack: ...b5 and ...e6',
          intro: 'Delay ...Nd7 and play ...b5/...Bb7/...e6 — a hippo-like structure.',
          line: `1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 b5 6. Bd3 Bb7 7. Nf3 Nd7 8. O-O e6`,
          summary: 'A flexible hedgehog: ...a6, ...b5, ...Bb7, ...Nd7, ...e6.',
        },
        {
          id: 'mod-a2',
          title: 'vs the Maróczy (c4)',
          intro: 'White grabs space with c4. Pin and trade the f3-knight, then use e5.',
          line: `1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. c4 Bg4 5. Be2 Nc6 6. d5 Bxf3 7. Bxf3 Ne5 8. Be2`,
          summary: '...Bg4xf3 and ...Ne5: good knight vs bad bishop.',
        },
        {
          id: 'mod-a3',
          title: 'vs Bc4 and Qe2',
          intro: 'Transpose to a Pirc and hit e5 with ...Nd5.',
          line: `1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. Bc4 Nf6 5. Qe2 O-O 6. O-O Bg4 7. e5 dxe5 8. dxe5 Nd5`,
          summary: 'Against Qe2 + e5, ...dxe5 and ...Nd5.',
        },
        {
          id: 'mod-a4',
          title: 'vs f3 (Yugoslav setup)',
          intro: 'Expand on the queenside quickly before White attacks.',
          line: `1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f3 a6 5. Be3 b5 6. Qd2 Nd7 7. a4 b4 8. Nd1 a5`,
          summary: '...a6/...b5–b4 drives the knight away.',
        },
      ],
      quiz: [
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2', 'Expand.', ['b5', 'Nd7'], '5...b5.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. c4', 'Pin the knight.', ['Bg4', 'Nc6', 'e5'], '4...Bg4.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. Bc4 Nf6 5. Qe2 O-O 6. O-O Bg4 7. e5 dxe5 8. dxe5', 'Centralise.', 'Nd5', '8...Nd5.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f3 a6 5. Be3 b5 6. Qd2 Nd7 7. a4', 'Gain more space.', ['b4', 'bxa4'], '7...b4.'),
        ch('plan', '1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. c4 Bg4 5. Be2 Nc6 6. d5 Bxf3 7. Bxf3 Ne5', 'Why trade on f3?', ['To get the e5-square for the knight', 'To win a pawn', 'To castle queenside', 'To open the g-file'], 0, 'The knight on e5 is excellent.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'mod-p1',
          title: '150 Attack with O-O-O: ...c5',
          intro: 'When White castles long, counter-attack with ...c5.',
          line: `1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. O-O-O b5 7. f4 Bb7 8. Nf3 b4! {Kick the c3-knight: then e4 has no defender.} 9. Ne2 Bxe4 {Grab the centre pawn. Black is a pawn up.}`,
          summary: 'When White plays Nf3 before defending e4, ...b4! kicks the c3-knight and wins the e4-pawn.',
        },
        {
          id: 'mod-p2',
          title: 'vs Bc4 + a4: ...c6 and ...Nbd7',
          intro: 'If White stops ...b5, play a Pirc with ...c6.',
          line: `1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. Bc4 Nf6 5. Qe2 O-O 6. O-O c6 7. a4 Nxe4! {A trick: after 8.Qxe4 d5 the fork wins the piece back.} 8. Qxe4 d5 {Fork! The queen and the c4-bishop are both attacked.} 9. Qh4 dxc4 {Black has won a pawn.}`,
          summary: 'With White’s queen on e2 and bishop on c4, ...Nxe4! and ...d5 is a fork trick worth a pawn.',
        },
        {
          id: 'mod-p3',
          title: 'Early ...c5: Benoni-style',
          intro: 'Hit d4 immediately; after d5 you get a Benoni structure.',
          line: `1. e4 g6 2. d4 Bg7 3. Nc3 c5 4. d5 d6 5. Bb5+ Bd7 6. a4 Na6`,
          summary: '...c5 + ...d6 and ...Na6–c7: queenside play.',
        },
      ],
      quiz: [
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. O-O-O b5 7. f4 Bb7 8. Nf3', 'White forgot to defend e4. Punish it!', 'b4', '8...b4! kicks the c3-knight, and then ...Bxe4 wins the centre pawn.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nf3 d6 4. Bc4 Nf6 5. Qe2 O-O 6. O-O', 'Solid move.', ['c6', 'Bg4', 'Nc6'], '6...c6.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3', 'Hit d4.', ['c5', 'd6', 'c6'], '3...c5.'),
        mv('1. e4 g6 2. d4 Bg7 3. Nc3 c5 4. d5 d6 5. Bb5+', 'Block.', ['Bd7', 'Nd7'], '5...Bd7.'),
        ch('evaluate', '1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. O-O-O b5 7. f4 Bb7 8. Nf3 b4 9. Ne2 Bxe4', 'How sharp is this?', ['Very sharp — opposite-side attacks', 'Dead equal endgame', 'Black is lost', 'White is lost'], 0, 'Both sides attack the other king — and Black has just won the e4-pawn.'),
      ],
    },
  ],
};

export default modern;
