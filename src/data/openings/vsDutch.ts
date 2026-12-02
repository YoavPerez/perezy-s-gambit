import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsDutch: Opening = {
  id: 'vs-dutch',
  name: 'vs the Dutch (1...f5)',
  side: 'white',
  group: '1.d4 openings',
  eco: 'A80–A99',
  moves: '1. d4 f5',
  difficulty: 2,
  summary:
    'Play c4, Nc3, Nf3 and g3 against every Dutch setup, prepare the e4 break, and know the Staunton Gambit (2.e4) as a sharp surprise.',
  ideas: [
    'e4 is the key break against every Dutch',
    'Against the Stonewall, trade the dark bishops (Bf4 or Ba3) and use e5',
    'Against the Leningrad, d5 and Rb1–b4 give queenside play',
    'The Staunton Gambit 2.e4 punishes careless defence',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'vdu-b1',
          title: 'Classical Dutch: prepare e4',
          intro: 'Develop with c4, Nc3, Nf3, g3 and Bg2, then break with e4.',
          line: `1. d4 f5 2. c4 Nf6 3. Nc3 e6 4. Nf3 Be7 5. g3 O-O 6. Bg2 d6 7. O-O Qe8 8. Re1 Qg6 9. e4 {The thematic break.}`,
          summary: 'Classical Dutch: Re1 and e4.',
        },
        {
          id: 'vdu-b2',
          title: 'Leningrad: d5 and Rb1',
          intro: 'Close the centre with d5 and expand on the queenside.',
          line: `1. d4 f5 2. c4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. g3 O-O 6. Bg2 d6 7. O-O Qe8 8. d5 Na6 9. Rb1 {b4–b5 next.}`,
          summary: 'Leningrad: d5, Rb1, b4.',
        },
        {
          id: 'vdu-b3',
          title: 'Stonewall: Bf4 and Qc2',
          intro: 'Develop the bishop outside the chain and fight for e5.',
          line: `1. d4 f5 2. c4 Nf6 3. Nc3 e6 4. Nf3 d5 5. Bf4 c6 6. e3 Be7 7. Bd3 O-O 8. O-O Ne4 9. Qc2`,
          summary: 'Stonewall: Bf4 controls e5; Qc2 and Ne5 later.',
        },
        {
          id: 'vdu-b4',
          title: 'Staunton Gambit (2.e4)',
          intro: 'Gambit a pawn to open lines against Black’s weakened king.',
          line: `1. d4 f5 2. e4 fxe4 3. Nc3 Nf6 4. Bg5 e6 5. Nxe4 Be7 6. Bxf6 Bxf6 7. Nf3 O-O 8. Bd3 {Pawn back, active pieces.}`,
          summary: 'Staunton: Nc3, Bg5 and Nxe4 regain the pawn.',
        },
      ],
      quiz: [
        mv('1. d4 f5', 'Develop and fight for e4.', ['c4', 'Nf3', 'g3', 'e4'], '2.c4.'),
        mv('1. d4 f5 2. c4 Nf6 3. Nc3 e6 4. Nf3 Be7 5. g3 O-O 6. Bg2 d6 7. O-O Qe8 8. Re1 Qg6', 'Break!', 'e4', '9.e4.'),
        mv('1. d4 f5 2. c4 Nf6 3. Nc3 g6 4. Nf3 Bg7 5. g3 O-O 6. Bg2 d6 7. O-O Qe8', 'Close the centre.', ['d5', 'Re1'], '8.d5.'),
        mv('1. d4 f5', 'Play the gambit.', ['e4', 'c4'], '2.e4.'),
        ch('idea', '1. d4 f5', 'What is White’s key central break against the Dutch?', ['e4', 'c5', 'b4', 'h4'], 0, 'e4 challenges f5.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'vdu-i1',
          title: '2.Bg5',
          intro: 'Provoke weaknesses before developing normally.',
          line: `1. d4 f5 2. Bg5 Nf6 3. Bxf6 exf6 4. e3 d5 5. c4 c6 6. Nc3 Be6 7. Qb3`,
          summary: '2.Bg5 Bxf6 gives Black doubled f-pawns; Qb3 hits b7.',
        },
        {
          id: 'vdu-i2',
          title: 'vs ...d5 and ...Bb4',
          intro: 'Black plays a Stonewall with ...Bb4. Develop and jump to e5.',
          line: `1. d4 f5 2. c4 Nf6 3. Nc3 d5 4. e3 e6 5. Nf3 Bb4 6. Bd3 O-O 7. O-O c6 8. Ne5`,
          summary: 'Ne5 is the dream square against a Stonewall.',
        },
        {
          id: 'vdu-i3',
          title: 'Classical with Qc2',
          intro: 'Prepare e4 with the queen.',
          line: `1. d4 f5 2. c4 Nf6 3. Nc3 e6 4. Nf3 Be7 5. g3 O-O 6. Bg2 d6 7. O-O Qe8 8. Qc2 Qh5 9. e4`,
          summary: 'Qc2 supports e4 and keeps the queen safe from ...Qh5 ideas.',
        },
        {
          id: 'vdu-i4',
          title: '2.Nf3 move order',
          intro: 'Flexible development before c4.',
          line: `1. d4 f5 2. Nf3 Nf6 3. g3 g6 4. Bg2 Bg7 5. O-O O-O 6. c4 d6 7. Nc3 Qe8 8. d5`,
          summary: 'Same Leningrad plan via Nf3/g3 first.',
        },
      ],
      quiz: [
        mv('1. d4 f5 2. Bg5 Nf6', 'Double the pawns.', 'Bxf6', '3.Bxf6.'),
        mv('1. d4 f5 2. c4 Nf6 3. Nc3 d5 4. e3 e6 5. Nf3 Bb4 6. Bd3 O-O 7. O-O c6', 'Take the outpost.', ['Ne5', 'Qc2', 'a3'], '8.Ne5.'),
        mv('1. d4 f5 2. c4 Nf6 3. Nc3 e6 4. Nf3 Be7 5. g3 O-O 6. Bg2 d6 7. O-O Qe8', 'Prepare e4 with the queen.', ['Qc2', 'Re1', 'b3'], '8.Qc2.'),
        mv('1. d4 f5 2. Bg5 Nf6 3. Bxf6 exf6 4. e3 d5 5. c4 c6 6. Nc3 Be6', 'Hit b7.', ['Qb3', 'Nf3'], '7.Qb3.'),
        ch('plan', '1. d4 f5 2. c4 Nf6 3. Nc3 d5 4. e3 e6 5. Nf3 Bb4 6. Bd3 O-O 7. O-O c6 8. Ne5', 'Why is e5 so strong for White here?', ['Black’s ...d5/...f5 pawns can never attack it', 'It attacks the king directly', 'It wins the queen', 'It prepares castling'], 0, 'A permanent outpost.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'vdu-a1',
          title: 'Leningrad: ...c6 and ...e5',
          intro: 'If Black hits back with ...e5, take en passant and use d6.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 c6 8. d5 e5 9. dxe6 Bxe6 10. b3`,
          summary: 'After ...e5 dxe6, the d6-pawn becomes a target.',
        },
        {
          id: 'vdu-a2',
          title: 'Stonewall: b3 and Ba3',
          intro: 'Trade Black’s good dark-squared bishop with Ba3.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7 8. a4 O-O 9. Ba3`,
          summary: 'Ba3 removes Black’s best minor piece.',
        },
        {
          id: 'vdu-a3',
          title: 'Staunton: 4...Nc6',
          intro: 'Black counter-attacks d4. Push d5 and use the queen.',
          line: `1. d4 f5 2. e4 fxe4 3. Nc3 Nf6 4. Bg5 Nc6 5. d5 Ne5 6. Qd4 Nf7 7. Bxf6 exf6 8. Nxe4 Be7`,
          summary: 'Against ...Nc6, d5 and Qd4 regain the pawn.',
        },
        {
          id: 'vdu-a4',
          title: 'Classical with ...Bb4',
          intro: 'Black pins the knight. Bd2, e3 and Bd3.',
          line: `1. d4 f5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 5. Bd2 O-O 6. e3 b6 7. Bd3 Bb7 8. O-O`,
          summary: 'Simple development; e4 comes later.',
        },
      ],
      quiz: [
        mv('1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 c6 8. d5 e5', 'Take en passant.', 'dxe6', '9.dxe6.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7 8. a4 O-O', 'Trade the good bishop.', 'Ba3', '9.Ba3.'),
        mv('1. d4 f5 2. e4 fxe4 3. Nc3 Nf6 4. Bg5 Nc6', 'Gain space.', ['d5', 'Nxe4'], '5.d5.'),
        mv('1. d4 f5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4', 'Break the pin.', ['Bd2', 'Qb3', 'Qc2'], '5.Bd2.'),
        ch('idea', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. b3 Qe7 8. a4 O-O 9. Ba3', 'Why Ba3?', ['Trade Black’s best bishop', 'Attack the king', 'Defend c4', 'Prepare O-O-O'], 0, 'Black’s dark bishop is their good piece.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'vdu-p1',
          title: 'Leningrad: Rb1 vs ...a5',
          intro: 'Prepare b4 even after ...a5.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8 8. Rb1 a5 9. b3 Na6 10. Bb2 c6 11. d5`,
          summary: 'Rb1, b3, Bb2 and d5 — slow queenside pressure.',
        },
        {
          id: 'vdu-p2',
          title: 'Stonewall: Bf4 trade',
          intro: 'Exchange dark bishops on f4 and recapture with the g-pawn.',
          line: `1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. Bf4 Bxf4 8. gxf4 O-O 9. e3`,
          summary: 'gxf4 controls e5 forever.',
        },
        {
          id: 'vdu-p3',
          title: 'Jobava vs the Dutch',
          intro: 'Nc3, Bf4 and Nb5 hit c7 early.',
          line: `1. d4 f5 2. Nc3 d5 3. Bf4 Nf6 4. e3 e6 5. Nb5 Na6 6. c4 c6 7. Nc3`,
          summary: 'Nb5 provokes ...Na6, then c4.',
        },
      ],
      quiz: [
        mv('1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3 O-O 6. O-O d6 7. Nc3 Qe8', 'Prepare b4.', ['Rb1', 'd5', 'Re1'], '8.Rb1.'),
        mv('1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6', 'Trade dark bishops.', ['Bf4', 'b3'], '7.Bf4.'),
        mv('1. d4 f5 2. Nc3 d5 3. Bf4 Nf6 4. e3 e6', 'Hit c7.', ['Nb5', 'Nf3'], '5.Nb5.'),
        ch('plan', '1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 d5 5. Nf3 c6 6. O-O Bd6 7. Bf4 Bxf4 8. gxf4', 'What did gxf4 achieve?', ['Permanent control of e5', 'An open h-file', 'A passed pawn', 'Nothing'], 0, 'The f4-pawn guards e5.'),
        ch('evaluate', '1. d4 f5 2. e4 fxe4 3. Nc3 Nf6 4. Bg5 e6 5. Nxe4 Be7 6. Bxf6 Bxf6 7. Nf3 O-O 8. Bd3', 'Material?', ['Equal material — the gambit pawn is back, and White is better developed', 'White is a pawn down', 'White is a piece up', 'Black is a piece up'], 0, 'Nxe4 regained the pawn, and White’s lead in development gives a clear edge.'),
      ],
    },
  ],
};

export default vsDutch;
