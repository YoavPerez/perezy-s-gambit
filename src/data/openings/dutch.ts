import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const dutch: Opening = {
  id: 'dutch',
  name: 'Dutch Defence',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'A80–A99',
  moves: '1. d4 f5',
  difficulty: 2,
  summary:
    'A fighting answer to 1.d4: grab e4 with the f-pawn and play for a kingside attack. Choose the Leningrad (…g6) or the Stonewall (…e6, …d5, …c6).',
  ideas: [
    'Control e4 — the key square in every Dutch',
    'Leningrad: ...g6, ...Bg7, ...d6 and ...e5 (or ...Qe8–f7/h5)',
    'Stonewall: pawns on c6–d5–e6–f5 and a knight on e4',
    'Watch out for early Bg5, h4 and e4 gambits',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'dut-b1',
          title: 'Leningrad Dutch',
          intro: 'Combine the Dutch with a King’s Indian fianchetto.',
          line: `1. d4 f5 {Control e4.} 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 {The Leningrad.} 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 {Preparing ...e5 and ...Qf7/...Qh5.} 8. d5 a5 {Secures c5 for a knight.}`,
          summary: 'Leningrad: ...g6, ...Bg7, ...O-O, ...d6 and ...Qe8 preparing ...e5.',
        },
        {
          id: 'dut-b2',
          title: 'Stonewall Dutch',
          intro: 'Build the stone wall: c6–d5–e6–f5. Then land a knight on e4.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 {The wall is complete. ((e4))} 6. O-O Bd6 7. b3 Qe7 {Prevents Ba3 trading Black’s good bishop.} 8. Ne5 O-O 9. Bb2 Nbd7`,
          summary: 'Stonewall: d5/e6/f5/c6 + Bd6, Qe7, O-O, then ...Ne4 or ...b6/...Bb7.',
        },
        {
          id: 'dut-b3',
          title: 'vs the Staunton Gambit',
          intro: 'White gambits with 2.e4. Accept and return the pawn at the right time.',
          line: `1. d4 f5 2. e4 {The Staunton Gambit.} fxe4 3. Nc3 Nf6 4. Bg5 Nc6 {Counter-attacking d4.} 5. d5 Ne5 6. Qd4 Nf7 7. Bxf6 exf6 8. Nxe4 Be7`,
          summary: 'Against the Staunton: ...Nf6, ...Nc6 and ...Ne5/Nf7. Black is solid.',
        },
        {
          id: 'dut-b4',
          title: 'vs 2.Nc3 Nf6 3.Bg5 e6',
          intro: 'Recapture with the queen and keep the bishop pair.',
          line: `1. d4 f5 2. Nc3 Nf6 3. Bg5 e6 4. Bxf6 Qxf6 5. e4 fxe4 6. Nxe4 Qg6 7. Nc3`,
          summary: 'Against 3.Bg5, ...e6 and ...Qxf6 keep the structure intact.',
        },
      ],
      quiz: [
        mv('1. d4', 'Play the Dutch.', 'f5', '1...f5 controls e4.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3', 'Play the Leningrad.', 'g6', '3...g6.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3', 'Complete the Stonewall.', 'c6', '5...c6.'),
        mv('1. d4 f5 2. e4', 'Accept the gambit.', 'fxe4', '2...fxe4.'),
        ch('idea', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7', 'Why 7...Qe7?', ['To stop Ba3 trading Black’s good bishop', 'To prepare ...Qb4', 'To defend e6 only', 'To castle queenside'], 0, 'White’s Ba3 would trade the dark bishops — good for White.'),
        ch('name', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6', 'What is this structure called?', ['Stonewall', 'Leningrad', 'Hedgehog', 'Maróczy'], 0, 'c6–d5–e6–f5 is the Stonewall.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'dut-i1',
          title: 'vs 2.Bg5',
          intro: 'White develops the bishop early to trade it for the f6-knight. Accept doubled pawns in return for the bishop pair.',
          line: `1. d4 f5 2. Bg5 Nf6 3. Bxf6 exf6 {Doubled pawns but two bishops.} 4. e3 d5 5. c4 c6 6. Nc3 Be6 7. Qb3 Qd7 {Protect b7 and keep the queens on. (7...Qb6 8.Qxb6 axb6 9.cxd5 leaves Black's pawns weak.)}`,
          summary: 'Versus 2.Bg5: ...Nf6, ...exf6 and ...d5/...c6 give the bishop pair, but White is a little better. Protect b7 with ...Qd7.',
        },
        {
          id: 'dut-i2',
          title: 'Leningrad: ...c6 and ...e5',
          intro: 'A flexible Leningrad plan: ...c6 and the ...e5 break.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 c6 8. d5 e5 {En passant possible — the centre opens.} 9. dxe6 Bxe6 10. Qd3`,
          summary: 'With ...c6 and ...e5, Black contests the centre; after dxe6 Bxe6 hit c4.',
        },
        {
          id: 'dut-i3',
          title: 'vs 2.Nc3',
          intro: 'White prepares e4 with Nc3. Play ...d5 and keep e4 under control.',
          line: `1. d4 f5 2. Nc3 Nf6 3. Bg5 d5 {Blocks e4.} 4. Bxf6 exf6 5. e3 c6 6. Bd3 Be6 7. Nge2 Nd7`,
          summary: 'Versus 2.Nc3: ...d5 stops e4; the bishop pair compensates for the doubled pawns.',
        },
        {
          id: 'dut-i4',
          title: 'Classical Dutch (…e6, …Be7, …d6)',
          intro: 'Black plays ...Qe8–g6 for a kingside attack.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 Be7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. Re1 Qg6 9. e4 fxe4 10. Nxe4 Nxe4 11. Rxe4 Nc6`,
          summary: 'Classical Dutch: ...Qe8–g6 and ...e5 ideas.',
        },
      ],
      quiz: [
        mv('1. d4 f5 2. Bg5', 'Develop and challenge the bishop.', ['Nf6', 'h6'], '2...Nf6 (or 2...h6).'),
        mv('1. d4 f5 2. Bg5 Nf6 3. Bxf6', 'Recapture.', 'exf6', '3...exf6 opens the bishop.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 c6 8. d5', 'Strike in the centre.', 'e5', '8...e5.'),
        mv('1. d4 f5 2. Nc3 Nf6 3. Bg5', 'Stop e4.', 'd5', '3...d5.'),
        ch('idea', '1. d4 f5 2. Nc3', 'What does 2.Nc3 prepare?', ['e4, opening the centre', 'b4', 'h4', 'Nb5'], 0, 'Nc3 supports e2–e4.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'dut-a1',
          title: 'Stonewall vs Bf4',
          intro: 'White trades the dark bishops with Bf4. Recapture and play ...Qe7 and ...Ne4.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. Bf4 Bxf4 8. gxf4 O-O 9. e3 Qe7 {e4 is Black’s square; ...Ne4 and ...Nd7 come next.}`,
          summary: 'After Bf4 Bxf4 gxf4, White’s structure is weakened; Black uses e4.',
        },
        {
          id: 'dut-a2',
          title: 'Leningrad: ...Qe8 and ...Na6',
          intro: 'The classic ...Qe8 setup with a knight jump to c5 after White plays d5.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. d5 a5 9. Nd4 Na6 10. e4 fxe4 11. Nxe4 Nxe4 12. Bxe4 Nc5 {The knight is excellent on c5.}`,
          summary: '...Qe8, ...a5, ...Na6–c5 — the knight on c5 is a long-term asset.',
        },
        {
          id: 'dut-a3',
          title: 'Staunton: 4.f3',
          intro: 'White re-gambits with f3. Return the pawn with ...d5.',
          line: `1. d4 f5 2. e4 fxe4 3. Nc3 Nf6 4. f3 d5 5. fxe4 dxe4 6. Bg5 Bf5 7. Nge2 e6 8. Ng3 Be7`,
          summary: 'Against 4.f3, ...d5 and ...Bf5 consolidate.',
        },
        {
          id: 'dut-a4',
          title: 'Stonewall vs Nh3',
          intro: 'White heads Nh3–f4. Play ...Bd6 and ...Qe7.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nh3 c6 6. O-O Bd6 7. Qc2 O-O 8. Nd2 Qe7`,
          summary: 'Against Nh3–f4, keep the Stonewall and play ...Qe7.',
        },
      ],
      quiz: [
        mv('1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. Bf4', 'Trade bishops.', 'Bxf4', '7...Bxf4.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. d5', 'Secure c5.', 'a5', '8...a5.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. d5 a5 9. Nd4', 'Develop the knight toward c5.', 'Na6', '9...Na6.'),
        ch('evaluate', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. Bf4 Bxf4 8. gxf4', 'What has changed?', ['White’s kingside pawns are weakened; e4 is Black’s', 'White is winning', 'Black lost a pawn', 'Nothing important'], 0, 'gxf4 damages White’s structure.'),
        ch('plan', '1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8', 'What does ...Qe8 prepare?', ['...e5 and ...Qf7/...Qh5', '...Qb5', '...Qe8–a4', 'Queenside castling'], 0, 'The queen supports ...e5 and can swing to the kingside.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'dut-p1',
          title: 'Leningrad: 8.Rb1',
          intro: 'White prepares b4. Black answers with ...a5 and keeps the queenside under control.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. Rb1 a5 9. b3 Na6 10. Bb2 c6 {Flexible: ...Qf7, ...e5 or ...Bd7 next.}`,
          summary: 'Against Rb1 + b4 plans, ...a5 and ...Na6 slow White’s expansion.',
        },
        {
          id: 'dut-p2',
          title: 'Stonewall: ...b6 and ...Bb7',
          intro: 'Solve the problem bishop by fianchettoing it.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7 8. Bb2 b6 9. Ne5 Bb7 10. Nd2 O-O 11. e3 Nbd7`,
          summary: 'Stonewall: ...b6 and ...Bb7 develop the "bad" bishop; ...c5 can follow.',
        },
        {
          id: 'dut-p3',
          title: 'Leningrad: 7...Na6',
          intro: 'An alternative to ...Qe8: ...Na6 and ...c6.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Na6 8. d5 Bd7 {Develop and prepare ...Nc5. (8...c5?! 9.dxc6 leaves Black with a weak d6-pawn.)} 9. Rb1 Nc5 {The knight is excellent on c5, eyeing e4.} 10. b4 Nfe4 {Trade off White's knight and keep the e4-square.}`,
          summary: '...Na6, ...Bd7 and ...Nc5 put pressure on e4 and the queenside.',
        },
      ],
      quiz: [
        mv('1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. Rb1', 'Stop b4.', 'a5', '8...a5.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7 8. Bb2', 'Prepare to develop the light bishop.', 'b6', '8...b6.'),
        ch('idea', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7 8. Bb2 b6', 'Why ...b6?', ['To fianchetto the c8-bishop to b7', 'To attack c4', 'To castle queenside', 'To defend a7'], 0, 'The light bishop is the Stonewall’s problem piece.'),
        ch('plan', '1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. Rb1', 'What does White plan with Rb1?', ['b4–b5 queenside expansion', 'Rb1–h1', 'Qb3 only', 'Castle again'], 0, 'Rb1 supports b4.'),
        ch('mistake', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3', 'What does Black want to avoid?', ['Ba3 trading the good dark-squared bishop', 'Nh4', 'Qd3', 'Kh1'], 0, 'Ba3 trades Black’s best bishop; 7...Qe7 stops it.'),
      ],
    },
  ],
};

export default dutch;
