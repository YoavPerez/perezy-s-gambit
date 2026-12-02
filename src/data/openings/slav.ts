import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const slav: Opening = {
  id: 'slav',
  name: 'Slav Defence',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'D10–D19',
  moves: '1. d4 d5 2. c4 c6',
  difficulty: 2,
  summary:
    'A solid defence where Black supports d5 with ...c6 and keeps the c8-bishop free to develop to f5 or g4.',
  ideas: [
    '...c6 supports d5 without blocking the bishop',
    'Take on c4 at the right moment, then develop ...Bf5',
    'Semi-Slav (...e6) leads to sharp play',
    'Solid structures and clear plans',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'slav-b1',
          title: 'Main line Slav',
          intro: 'Take on c4, develop the bishop to f5, and play ...e6 and ...Bb4.',
          line: `1. d4 d5 2. c4 c6 {The Slav.} 3. Nf3 Nf6 4. Nc3 dxc4 {Take the pawn.} 5. a4 Bf5 {Develop the bishop outside the chain.} 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O 9. Qe2 Nbd7 10. e4 Bg6`,
          summary: 'Main Slav: ...dxc4, ...Bf5, ...e6, ...Bb4, ...O-O, ...Nbd7.',
        },
        {
          id: 'slav-b2',
          title: 'Exchange Slav',
          intro: 'Symmetrical structure. Develop actively.',
          line: `1. d4 d5 2. c4 c6 3. cxd5 cxd5 4. Nc3 Nf6 5. Bf4 Nc6 6. e3 Bf5 7. Nf3 e6 8. Qb3 Bb4 9. Bb5 O-O`,
          summary: 'Exchange Slav: copy and be active. ...Bb4 and ...O-O.',
        },
        {
          id: 'slav-b3',
          title: 'vs 4.Qc2',
          intro: 'White defends c4 with the queen. Take on c4 and develop the bishop to f5 with tempo.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Qc2 dxc4 5. Qxc4 Bf5 {Developing outside the pawn chain.} 6. Nc3 e6 7. g3 Nbd7 8. Bg2 Be7 9. O-O O-O`,
          summary: 'Against 4.Qc2: ...dxc4 and ...Bf5 with easy development.',
        },
        {
          id: 'slav-b4',
          title: 'Schlechter (…g6)',
          intro: 'A Grünfeld-style Slav: fianchetto the king’s bishop.',
          line: `1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 g6 5. Nf3 Bg7 6. Be2 O-O 7. O-O Bg4 {Pressure on d4.}`,
          summary: 'Schlechter: ...g6, ...Bg7, ...O-O and ...Bg4 or ...dxc4.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4', 'Play the Slav.', 'c6', '2...c6.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4', 'Develop the bishop.', 'Bf5', '5...Bf5.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. e3 e6 7. Bxc4', 'Pin the knight.', 'Bb4', '7...Bb4.'),
        ch('idea', '1. d4 d5 2. c4 c6', 'Why ...c6?', ['Support d5 without blocking the c8-bishop', 'Prepare ...Qa5', 'Attack d4', 'Prepare ...b5'], 0, 'The bishop stays free.'),
        mv('1. d4 d5 2. c4 c6 3. cxd5', 'Recapture.', 'cxd5', '3...cxd5.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'slav-i1',
          title: 'Against 4.e3: ...Bf5',
          intro: 'If White protects c4 with e3, develop the bishop to f5. After Nh4, give it up.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Nh4 Bg6 7. Nxg6 hxg6 {Open h-file.} 8. Bd3 Nbd7 9. O-O Bd6 10. h3`,
          summary: 'After Nh4xg6, Black gets the open h-file.',
        },
        {
          id: 'slav-i2',
          title: 'Chebanenko (4...a6)',
          intro: 'A flexible system: ...a6 prepares ...b5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 5. e3 b5 6. b3 Bg4 7. h3 Bxf3 8. Qxf3 e6 9. Bd2 Nbd7`,
          summary: 'Chebanenko: ...a6, ...b5, ...Bg4.',
        },
        {
          id: 'slav-i3',
          title: 'Alekhine Variation (5.e3 b5)',
          intro: 'If White doesn’t play a4, keep the c4-pawn with ...b5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. e3 b5 {Hold the pawn.} 6. a4 b4 7. Na2 e6 8. Bxc4 Be7 9. O-O O-O`,
          summary: 'Versus 5.e3, ...b5 and ...b4 gain queenside space.',
        },
        {
          id: 'slav-i4',
          title: 'Steiner (5...Bg4)',
          intro: 'An alternative to ...Bf5: pin the knight and fight for e5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bg4 6. Ne5 Bh5 7. f3 Nfd7 8. Nxc4 e5 {Strike in the centre.}`,
          summary: 'Steiner: ...Bg4–h5 and ...e5 challenge White’s centre.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3', 'Develop the bishop.', ['Bf5', 'Bg4'], '4...Bf5 (or 4...Bg4).'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Nh4', 'Save the bishop.', 'Bg6', '6...Bg6.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3', 'Play the Chebanenko.', 'a6', '4...a6.'),
        ch('idea', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Nc3 e6 6. Nh4 Bg6 7. Nxg6 hxg6', 'What does Black get?', ['An open h-file', 'An extra pawn', 'The bishop pair', 'A won endgame'], 0, 'Half-open h-file.'),
        ch('plan', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 5. e3', 'What does ...a6 prepare?', ['...b5', '...a5', '...Ra7', '...Qa5'], 0, 'Queenside expansion.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'slav-a1',
          title: 'Meran (Semi-Slav)',
          intro: 'Black plays ...e6 and ...Nbd7, then ...dxc4 and ...b5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3 dxc4 7. Bxc4 b5 8. Bd3 Bb7 9. O-O a6 10. e4 c5 11. d5 Qc7 12. dxe6 fxe6 13. Bc2 c4`,
          summary: 'Meran: ...dxc4, ...b5, ...Bb7, ...a6, ...c5.',
        },
        {
          id: 'slav-a2',
          title: 'Moscow Variation',
          intro: 'Against 5.Bg5, play ...h6 and take the bishop pair.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6 7. e3 Nd7 8. Bd3 dxc4 9. Bxc4 g6 10. O-O Bg7`,
          summary: 'Moscow: bishop pair and solid position.',
        },
        {
          id: 'slav-a3',
          title: 'Anti-Meran: 6.Qc2',
          intro: 'White avoids the Meran. Take on c4 and play ...b5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Qc2 Bd6 7. Bd3 O-O 8. O-O dxc4 9. Bxc4 b5 10. Bd3 Bb7`,
          summary: 'Against 6.Qc2, ...Bd6, ...O-O, ...dxc4 and ...b5 with ...c5 or ...e5 later.',
        },
        {
          id: 'slav-a4',
          title: 'Quiet 4.e3 Bf5 5.Bd3',
          intro: 'Trade the light bishops and break with ...e5 later.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 5. Bd3 Bxd3 6. Qxd3 e6 7. O-O Nbd7 8. Nc3 Bd6 9. e4 dxe4 10. Nxe4 Nxe4 11. Qxe4 O-O {King to safety first. (11...Qc7? 12.Qg4 hits g7.)}`,
          summary: 'After Bd3 Bxd3 Qxd3, a solid structure; castle before ...Qc7, then ...e5 or ...c5 follow.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3', 'Take the pawn.', 'dxc4', '6...dxc4.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3 dxc4 7. Bxc4', 'Gain space.', 'b5', '7...b5.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5', 'Play the Moscow.', 'h6', '5...h6.'),
        ch('name', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6', 'Name this.', ['Semi-Slav', 'Slav', 'QGD', 'Catalan'], 0, '...c6 + ...e6.'),
        ch('evaluate', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6', 'Evaluate.', ['Equal: Black has the bishop pair', 'White winning', 'Black winning', 'Draw'], 0, 'Balanced.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'slav-p1',
          title: 'Slav: 6.Ne5',
          intro: 'White plays Ne5 to regain c4. Black plays ...Nbd7 and ...e5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. Ne5 Nbd7 7. Nxc4 Qc7 8. g3 e5 9. dxe5 Nxe5 10. Bf4 Nfd7 11. Bg2 g5 12. Ne3 gxf4 13. Nxf5`,
          summary: 'Sharp: ...Qc7, ...e5, ...Nfd7, ...g5!',
        },
        {
          id: 'slav-p2',
          title: 'Geller Gambit',
          intro: 'White sacrifices a pawn with 5.e4. Black holds with ...b5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. e4 b5 6. e5 Nd5 7. a4 e6 8. axb5 Nxc3 9. bxc3 cxb5 10. Ng5 Bb7 11. Qh5 g6 12. Qg4 Be7`,
          summary: 'Geller: ...b5, ...Nd5, ...e6, ...Bb7, ...g6.',
        },
        {
          id: 'slav-p3',
          title: 'Anti-Moscow Gambit',
          intro: 'Black grabs c4 and holds it with ...g5 and ...b5.',
          line: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bh4 dxc4 7. e4 g5 8. Bg3 b5 9. Be2 Bb7 10. O-O Nbd7`,
          summary: 'Anti-Moscow: ...dxc4, ...g5, ...b5 — Black keeps the extra pawn; White gets the initiative.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. Ne5', 'Develop.', ['Nbd7', 'e6'], '6...Nbd7 or 6...e6.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. Ne5 Nbd7 7. Nxc4 Qc7 8. g3', 'Strike.', 'e5', '8...e5.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. e4', 'Hold the pawn.', 'b5', '5...b5.'),
        ch('idea', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. Ne5 Nbd7 7. Nxc4 Qc7 8. g3 e5 9. dxe5 Nxe5 10. Bf4 Nfd7 11. Bg2', 'Black’s bold move?', ['...g5', '...h5', '...Bb4', '...O-O-O'], 0, '...g5!'),
        ch('name', '1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. e4', 'Name this.', ['Geller Gambit', 'Marshall Gambit', 'Winawer Counter', 'Slav Exchange'], 0, '5.e4.'),
      ],
    },
  ],
};

export default slav;
