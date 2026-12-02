import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const pirc: Opening = {
  id: 'pirc',
  name: 'Pirc Defence',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'B07–B09',
  moves: '1. e4 d6 2. d4 Nf6 3. Nc3 g6',
  difficulty: 2,
  summary:
    'A hypermodern defence: let White build a centre, fianchetto the bishop and strike back with ...c5 or ...e5. Flexible and full of counter-punches.',
  ideas: [
    'The g7-bishop is Black’s best piece — keep the long diagonal open',
    'Counter-strike with ...e5 or ...c5 at the right moment',
    'Against Be3 + Qd2 (150 Attack) expand on the queenside with ...c6, ...b5',
    'Against the Austrian (f4) ...c5 or ...Na6/...c5 hit the centre',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'pir-b1',
          title: 'Classical: 4.Nf3',
          intro: 'Against White’s quiet setup, develop and strike with ...e5.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 {The Pirc setup.} 4. Nf3 Bg7 5. Be2 O-O 6. O-O Bg4 {Pressure on d4 through the f3-knight.} 7. Be3 Nc6 8. Qd2 e5 {The central break.}
          9. d5 Ne7 10. Rad1 Bd7 {Like a King’s Indian: next comes ...Nh5 or ...Ne8 and the ...f5 break.}`,
          summary: 'Classical Pirc: ...Bg4, ...Nc6 and ...e5. After d5 play on the kingside with ...Nh5 and ...f5.',
        },
        {
          id: 'pir-b2',
          title: 'vs the 150 Attack',
          intro: 'White plays Be3, Qd2 and Bh6. Trade the bishop and expand on the queenside.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2 c6 {Flexible: preparing ...b5.} 6. f3 b5 {Queenside space.} 7. Nge2 Nbd7 8. Bh6 Bxh6 9. Qxh6 Bb7 {Delay castling — the queen on h6 is a bit offside.}`,
          summary: 'Against Be3/Qd2: ...c6, ...b5, ...Nbd7. Keep the king flexible.',
        },
        {
          id: 'pir-b3',
          title: 'vs the Austrian: 5...O-O 6.Bd3 Na6',
          intro: 'The Austrian Attack (4.f4) is White’s most aggressive try. Castle, then hit back with ...c5.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 {The Austrian Attack.} Bg7 5. Nf3 O-O 6. Bd3 Na6 {The knight supports ...c5 and can jump to b4.} 7. O-O c5 8. d5 Rb8 {Preparing ...b5.}`,
          summary: 'Versus the Austrian: castle, ...Na6, ...c5 and ...b5 — counterplay on the queenside.',
        },
        {
          id: 'pir-b4',
          title: 'vs 4.Bc4',
          intro: 'White aims at f7. Play ...c6 and challenge e5 ideas.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Bc4 Bg7 5. Qe2 c6 6. e5 dxe5 7. dxe5 Nd5 8. Bd2 O-O 9. Nf3`,
          summary: 'Versus 4.Bc4, ...c6 and ...Nd5 neutralise e5.',
        },
      ],
      quiz: [
        mv('1. e4 d6 2. d4 Nf6 3. Nc3', 'Play the Pirc.', 'g6', '3...g6 prepares ...Bg7.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3', 'Develop the key piece.', 'Bg7', '4...Bg7.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O Bg4 7. Be3 Nc6 8. Qd2', 'Central break!', 'e5', '8...e5.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2', 'Prepare queenside expansion.', ['c6', 'a6'], '5...c6 prepares ...b5.'),
        ch('idea', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O Bg4', 'What does ...Bg4 pressure?', ['The d4-pawn, by pinning its defender on f3', 'The h2-pawn', 'The e4-pawn directly', 'The White queen on d1 only'], 0, 'The f3-knight defends d4; pinning it adds pressure.'),
        ch('name', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4', 'What is this White system called?', ['Austrian Attack', '150 Attack', 'Byrne Variation', 'Classical'], 0, '4.f4 is the Austrian Attack.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'pir-i1',
          title: 'Austrian: 5...c5 6.Bb5+',
          intro: 'Strike with ...c5 at once. The famous 6.Bb5+ line is very sharp — know it!',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 {Immediate counter-strike.} 6. Bb5+ Bd7 7. e5 Ng4 8. e6 Bxb5 9. exf7+ Kd7 {The king walks but Black is fine.}
          10. Nxb5 Qa5+ 11. Nc3 cxd4 {Black regains material.}`,
          summary: '6.Bb5+ Bd7 7.e5 Ng4 8.e6 Bxb5! 9.exf7+ Kd7 — wild but balanced.',
        },
        {
          id: 'pir-i2',
          title: 'vs 4.Bg5',
          intro: 'White pins the f6-knight. Kick the bishop and gain space on the kingside.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Bg5 Bg7 5. Qd2 h6 {Ask the bishop.} 6. Bh4 g5 7. Bg3 Nh5 {Hunting the bishop pair.} 8. Nge2 Nxg3 9. Nxg3 c5 {Hit d4 at once; Black's bishop pair needs open lines. (9...c6 is too slow.)}`,
          summary: 'Against 4.Bg5: ...h6, ...g5 and ...Nh5 win the bishop pair.',
        },
        {
          id: 'pir-i3',
          title: 'Classical with ...c6 and ...a5',
          intro: 'A modern way to meet the Classical: ...c6 and ...a5 stop White’s queenside expansion.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O c6 7. a4 a5 8. h3 Na6 {Heading for b4.} 9. Be3 Nb4 {A stable knight on b4.}`,
          summary: '...c6 + ...a5 + ...Na6–b4: a solid outpost on b4.',
        },
        {
          id: 'pir-i4',
          title: 'Austrian: 6.e5',
          intro: 'White pushes immediately. Undermine with ...c5.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 O-O 6. e5 Nfd7 7. h4 c5 8. h5 cxd4 9. Qxd4 Nc6 10. Qf2 Qb6 {Offer the queen trade: White's attack on the h-file loses its punch without queens. (10...dxe5? 11.hxg6 opens the h-file.)}`,
          summary: 'Against 6.e5, ...Nfd7 and ...c5 hit the centre; offer the queen trade with ...Qb6 when White attacks on the h-file.',
        },
      ],
      quiz: [
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3', 'Strike the centre immediately.', ['c5', 'O-O'], '5...c5 (5...O-O is also fine).'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 6. Bb5+', 'Block the check.', 'Bd7', '6...Bd7.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 6. Bb5+ Bd7 7. e5 Ng4 8. e6', 'Find the key capture.', 'Bxb5', '8...Bxb5!'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Bg5 Bg7 5. Qd2', 'Ask the bishop.', 'h6', '5...h6.'),
        ch('plan', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O c6 7. a4 a5 8. h3 Na6', 'Where is the a6-knight going?', ['b4', 'c7', 'c5', 'b8'], 0, 'b4 is a secure outpost thanks to ...a5.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'pir-a1',
          title: '150 Attack: ...b5 and ...e5',
          intro: 'Delay ...Bg7 and play on the queenside first, then hit the centre.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2 b5 6. Bd3 Nbd7 7. Nf3 e5 {Central counter.} 8. O-O Bg7 9. a4 b4 10. Ne2 a5 {Support the b4-pawn first. (10...O-O? 11.dxe5 dxe5 12.Ng5 hits e5 and the kingside.)}`,
          summary: 'Flexible move order: ...c6, ...b5, ...Nbd7, ...e5, then ...Bg7.',
        },
        {
          id: 'pir-a2',
          title: 'vs 4.Nf3 Bg7 5.h3',
          intro: 'White prevents ...Bg4. Black expands with ...a6 and ...b5 or plays ...e6 & ...Bb7.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. h3 {No ...Bg4.} O-O 6. Be3 a6 7. a4 b6 8. Bd3 Bb7 9. O-O e6 {Hedgehog-style: ...c5 and ...Nbd7 next.}`,
          summary: 'Against 5.h3: ...a6, ...b6, ...Bb7 and ...e6 — a flexible hedgehog structure.',
        },
        {
          id: 'pir-a3',
          title: 'Classical: 9.dxe5',
          intro: 'If White exchanges on e5, the d-file opens.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. Be2 O-O 6. O-O Bg4 7. Be3 Nc6 8. Qd2 e5 9. dxe5 dxe5 10. Rad1 Qc8`,
          summary: 'After dxe5, avoid the queen trade with ...Qc8 and keep the pieces.',
        },
        {
          id: 'pir-a4',
          title: 'vs 4.f3 and Be3',
          intro: 'Expand on the queenside with ...c6 and ...b5.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f3 c6 5. Be3 b5 6. Qd2 Nbd7 7. g4 h6`,
          summary: 'Against the f3/Be3 setup, ...c6 and ...b5 give queenside counterplay.',
        },
      ],
      quiz: [
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2', 'Expand on the queenside.', 'b5', '5...b5.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2 b5 6. Bd3 Nbd7 7. Nf3', 'Hit the centre.', 'e5', '7...e5.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. h3 O-O 6. Be3 a6 7. a4 b6 8. Bd3', 'Fianchetto again.', 'Bb7', '8...Bb7.'),
        ch('idea', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. h3', 'What does 5.h3 prevent?', ['...Bg4 pinning the knight', '...Nh5', '...g5', '...O-O'], 0, 'h3 rules out ...Bg4.'),
        ch('evaluate', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2 b5 6. Bd3 Nbd7 7. Nf3 e5 8. O-O Bg7', 'How is the position?', ['White is somewhat better, but Black is solid', 'White is winning', 'Black is winning', 'Black’s king is lost'], 0, 'White has more space and easy development; Black’s ...b5 has loosened the queenside, but there is no knockout.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'pir-p1',
          title: 'Austrian: 6.dxc5 Qa5',
          intro: 'If White takes on c5, regain the pawn with the queen and develop quickly.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 6. dxc5 Qa5 {Pins and hits c5.} 7. Bd3 Qxc5 8. Qe2 O-O 9. Be3 Qa5 10. O-O Bg4 {Pressure on the f3-knight and e4.}`,
          summary: 'After 6.dxc5 Qa5, Black regains the pawn and pressures e4.',
        },
        {
          id: 'pir-p2',
          title: '150 Attack: early Bh6 & ...Qa5',
          intro: 'If White trades bishops quickly, use the queen actively on the queenside.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2 c6 6. Bh6 Bxh6 7. Qxh6 Qa5 {Pinning the c3-knight and eyeing e5/h5.} 8. Bd3 c5 9. Nf3 Bg4`,
          summary: 'After Bh6 Bxh6 Qxh6, ...Qa5 and ...c5 bring counterplay against White’s centre.',
        },
        {
          id: 'pir-p3',
          title: '150 Attack: ...h5',
          intro: 'Stop White’s g4/h4 storm with ...h5.',
          line: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2 b5 6. f3 Nbd7 7. g4 h5`,
          summary: '...h5 halts White’s kingside expansion.',
        },
      ],
      quiz: [
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 6. dxc5', 'Regain the pawn soon.', 'Qa5', '6...Qa5.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 6. dxc5 Qa5 7. Bd3', 'Take back the pawn.', 'Qxc5', '7...Qxc5.'),
        mv('1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2 c6 6. Bh6', 'Trade the bishops.', 'Bxh6', '6...Bxh6.'),
        ch('idea', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2 c6 6. Bh6 Bxh6 7. Qxh6 Qa5', 'Why 7...Qa5?', ['Pins the c3-knight and activates the queen', 'Prepares ...Qh5', 'Defends the king', 'Wins the a2 pawn by force'], 0, 'Active queen play is the antidote to White’s kingside pressure.'),
        ch('plan', '1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 c5 6. dxc5 Qa5 7. Bd3 Qxc5 8. Qe2 O-O 9. Be3 Qa5 10. O-O Bg4', 'What is Black pressuring?', ['The e4-pawn via ...Bxf3 and ...Nc6', 'The h2-pawn', 'The d3-bishop', 'b2'], 0, 'Removing the f3-knight weakens e4.'),
      ],
    },
  ],
};

export default pirc;
