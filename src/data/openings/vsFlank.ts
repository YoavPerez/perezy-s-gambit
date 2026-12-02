import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsFlank: Opening = {
  id: 'vs-flank',
  name: 'vs Flank Openings (1.g3, 1.b3, 1.Nf3, 1.e3…)',
  side: 'black',
  group: 'vs flank openings',
  eco: 'A00–A06',
  // Lessons start from different first moves, so there are no shared defining moves.
  moves: '',
  difficulty: 1,
  summary:
    'Simple answers to the rarer first moves: take the centre with ...e5/...d5, develop, and punish slow play. Covers 1.g3, 1.b3, 1.b4, 1.Nf3, 1.e3, 1.d3, 1.Nc3, 1.f4 and 1.a3.',
  ideas: [
    'Occupy the centre with ...e5 and ...d5 — White gave it to you',
    'Against fianchettos, ...c6 blunts the long diagonal',
    'Against 1.b3/1.b4, ...e5 hits the b2-bishop’s target',
    'Develop knights before bishops and castle early',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'vfl-b1',
          title: 'vs 1.g3: ...e5 and ...d5',
          intro: 'Take the whole centre and develop calmly.',
          line: `1. g3 e5 {Take the centre.} 2. Bg2 d5 3. d3 Nf6 4. Nf3 Nc6 5. O-O Be7 6. c4 O-O`,
          summary: 'vs 1.g3: ...e5, ...d5, ...Nf6, ...Nc6, ...Be7, ...O-O.',
        },
        {
          id: 'vfl-b2',
          title: 'vs 1.b3 (Nimzo-Larsen)',
          intro: 'Defend e5 with ...Nc6 and use ...Bd6.',
          line: `1. b3 e5 2. Bb2 Nc6 3. e3 d5 4. Bb5 Bd6 5. f4 Qh4+ {Disrupt White’s king.} 6. g3 Qe7`,
          summary: 'vs 1.b3: ...e5, ...Nc6, ...d5, ...Bd6.',
        },
        {
          id: 'vfl-b3',
          title: 'vs 1.Nf3 d5 2.d4: Queen’s pawn',
          intro: 'If White transposes to 1.d4, use your ...Nf6/...e6/...c5 setup.',
          line: `1. Nf3 d5 2. d4 Nf6 3. Bf4 e6 4. e3 c5 5. c3 Nc6 6. Nbd2 Bd6`,
          summary: 'Same plan as against the London.',
        },
        {
          id: 'vfl-b4',
          title: 'vs 1.Nc3 (Van Geet)',
          intro: 'Gain space with ...d5 and ...d4.',
          line: `1. Nc3 d5 2. e4 d4 {Kick the knight.} 3. Nce2 e5 4. Ng3 Be6 5. Nf3 Nd7`,
          summary: 'vs 1.Nc3: ...d5–d4 gains space with tempo.',
        },
        {
          id: 'vfl-b5',
          title: 'vs 1.Nc3 Nf6 2.Nf3',
          intro: 'White develops knights first. Take the centre with ...d5 and develop the bishop to f5.',
          line: `1. Nc3 Nf6 2. Nf3 Nc6 3. d4 d5 {Now it is a Queen’s pawn game.} 4. Bf4 Bf5 5. e3 e6 6. Bb5 Bb4 {Copy and pin.}`,
          summary: 'Against 1.Nc3/2.Nf3: ...Nf6, ...Nc6, ...d5, ...Bf5, ...e6.',
        },
      ],
      quiz: [
        mv('1. g3', 'Take the centre.', ['e5', 'd5', 'Nf6'], '1...e5.'),
        mv('1. b3', 'Take the centre.', ['e5', 'd5'], '1...e5.'),
        mv('1. b3 e5 2. Bb2', 'Defend e5.', ['Nc6', 'd6'], '2...Nc6.'),
        mv('1. Nc3 d5 2. e4', 'Gain space with tempo.', ['d4', 'dxe4'], '2...d4.'),
        mv('1. Nf3 d5 2. d4', 'Develop.', ['Nf6', 'e6', 'c5'], '2...Nf6.'),
        ch('idea', '1. b3 e5 2. Bb2 Nc6 3. e3 d5 4. Bb5 Bd6 5. f4', 'Why 5...Qh4+?', ['To force g3 and weaken White’s kingside', 'To win a pawn', 'To trade queens', 'To defend e5'], 0, 'g3 weakens the light squares.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'vfl-i1',
          title: 'vs 1.g3 and c4',
          intro: 'If White plays an English with g3, play ...c6 and ...d5.',
          line: `1. g3 e5 2. Bg2 d5 3. c4 c6 4. cxd5 cxd5 5. Qb3 Nc6 6. Nc3 Nf6`,
          summary: 'Against 1.g3 + c4: ...c6 and ...d5, then ...Nc6/...Nf6.',
        },
        {
          id: 'vfl-i2',
          title: 'vs 1.e3',
          intro: 'Take the centre; if White plays d4, take and develop.',
          line: `1. e3 e5 2. d4 exd4 3. exd4 d5 4. Nf3 Nf6 5. Bd3 Bd6 6. O-O O-O`,
          summary: 'vs 1.e3: ...e5, then a symmetrical position.',
        },
        {
          id: 'vfl-i3',
          title: 'vs the Bird (1.f4)',
          intro: 'Fianchetto and play ...c5.',
          line: `1. f4 d5 2. Nf3 g6 3. e3 Bg7 4. Be2 Nf6 5. O-O O-O 6. d3 c5`,
          summary: 'vs Bird: ...d5, ...g6, ...Bg7, ...Nf6, ...O-O, ...c5.',
        },
        {
          id: 'vfl-i4',
          title: 'vs 1.b3 with c4',
          intro: 'White hits d5. Recapture with the knight.',
          line: `1. b3 e5 2. Bb2 Nc6 3. c4 Nf6 4. e3 d5 5. cxd5 Nxd5 6. a3 Bd6`,
          summary: 'A reversed Sicilian with a tempo less for White.',
        },
        {
          id: 'vfl-i5',
          title: 'vs 1.e3 with ...g6',
          intro: 'Your fianchetto works against quiet first moves too.',
          line: `1. e3 g6 2. Nf3 Bg7 3. d4 d6 4. Be2 Nf6 5. O-O O-O 6. c4 {Now ...c5 or ...e5.} c5`,
          summary: 'Against 1.e3: ...g6, ...Bg7, ...d6, ...Nf6, ...O-O and ...c5.',
        },
      ],
      quiz: [
        mv('1. g3 e5 2. Bg2 d5 3. c4', 'Support d5.', ['c6', 'dxc4', 'd4'], '3...c6.'),
        mv('1. e3 e5 2. d4', 'Take.', ['exd4', 'e4'], '2...exd4.'),
        mv('1. f4', 'Take the centre.', ['d5', 'e5', 'Nf6'], '1...d5.'),
        mv('1. b3 e5 2. Bb2 Nc6 3. c4 Nf6 4. e3', 'Strike.', ['d5', 'Be7'], '4...d5.'),
        ch('name', '1. f4', 'What is 1.f4 called?', ['Bird’s Opening', 'Larsen’s Opening', 'Polish Opening', 'Grob'], 0, '1.f4 is the Bird.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'vfl-a1',
          title: 'vs 1.Nf3 d5 2.c4: ...d4',
          intro: 'Advance and gain space; White’s knight lacks d4.',
          line: `1. Nf3 d5 2. c4 d4 3. e3 Nc6 4. exd4 Nxd4 5. Nxd4 Qxd4 6. Nc3 c6`,
          summary: '...d4 against the Réti: a central bind.',
        },
        {
          id: 'vfl-a2',
          title: 'vs 1.Nc3 e5',
          intro: 'If White plays Nf3 and d4, take and develop.',
          line: `1. Nc3 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Bg5 Bb4 {Pin the c3-knight and pressure e4. (5...Be7? 6.Nf5! is annoying.)}`,
          summary: 'A Scotch-like position with an extra tempo for Black’s structure.',
        },
        {
          id: 'vfl-a3',
          title: 'vs 1.g3 g6: the Botvinnik bind reversed',
          intro: 'If you fianchetto too, strike with ...c5 and ...d6.',
          line: `1. g3 g6 2. Bg2 Bg7 3. e4 c5 4. Ne2 Nc6 5. c3 e5! {The Botvinnik setup with colours reversed: c5 and e5 clamp d4, so White's d4 break is hard to play.} 6. O-O Nge7 {The knight goes to e7, leaving the f-pawn free for ...f5 later.} 7. d3 O-O {King to safety; Black has a comfortable, flexible position.}`,
          summary: 'Versus 1.g3 g6 with e4 and c3, ...c5 + ...e5 clamp the d4-square.',
        },
        {
          id: 'vfl-a4',
          title: 'vs 1.d3',
          intro: 'Take the centre and develop.',
          line: `1. d3 e5 2. e4 Nf6 3. Nf3 Nc6 4. Be2 d5 5. Nbd2 Bc5 6. O-O O-O`,
          summary: 'vs 1.d3: free development and a big centre.',
        },
      ],
      quiz: [
        mv('1. Nf3 d5 2. c4', 'Gain space.', ['d4', 'e6', 'c6', 'dxc4'], '2...d4.'),
        mv('1. Nc3 e5 2. Nf3 Nc6 3. d4', 'Take.', 'exd4', '3...exd4.'),
        mv('1. g3 g6 2. Bg2 Bg7 3. e4', 'Hit d4 in advance.', ['c5', 'd6', 'e5'], '3...c5.'),
        mv('1. d3', 'Take the centre.', ['e5', 'd5'], '1...e5.'),
        ch('plan', '1. Nf3 d5 2. c4 d4', 'What does ...d4 do?', ['Gains space and takes d4 from White’s pieces', 'Wins a pawn', 'Prepares ...Qd5', 'Nothing'], 0, 'A central space advantage.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'vfl-p1',
          title: 'vs the Polish (1.b4)',
          intro: 'Take the pawn with the bishop and develop quickly.',
          line: `1. b4 e5 2. Bb2 Bxb4 3. Bxe5 Nf6 4. c4 O-O 5. Nf3 d5`,
          summary: 'vs 1.b4: ...e5, ...Bxb4, ...Nf6, ...O-O, ...d5.',
        },
        {
          id: 'vfl-p2',
          title: 'vs 1.a3 (Anderssen)',
          intro: 'Treat it as an English with an extra a3. Take the centre.',
          line: `1. a3 e5 2. c4 Nf6 3. Nc3 d5 4. cxd5 Nxd5 5. Qc2 Nb6`,
          summary: 'vs 1.a3: ...e5, ...Nf6, ...d5.',
        },
        {
          id: 'vfl-p3',
          title: 'vs 1.Nf3 + b3',
          intro: 'Against a Queen’s Indian Attack, develop the bishop to f5.',
          line: `1. Nf3 d5 2. d4 Nf6 3. b3 Nc6 4. Bb2 Bf5 5. Nbd2 Nb4! {With the knight gone from b1, c2 and a2 are weak: ...Nxc2+ is threatened.} 6. Rc1 Nxa2 {Grab the pawn.} 7. Ra1 Nb4 {The knight returns with a clean extra pawn.} 8. Rc1 e6 {Now develop calmly; Black is a pawn up.}`,
          summary: '...Nc6 and ...Bf5: easy development. If White plays b3 and Nbd2, ...Nb4! hits c2 and wins the a2-pawn.',
        },
      ],
      quiz: [
        mv('1. b4', 'Take the centre.', ['e5', 'd5'], '1...e5.'),
        mv('1. b4 e5 2. Bb2', 'Grab the pawn.', ['Bxb4', 'd6', 'f6'], '2...Bxb4.'),
        mv('1. a3', 'Take the centre.', ['e5', 'd5'], '1...e5.'),
        mv('1. Nf3 d5 2. d4 Nf6 3. b3 Nc6 4. Bb2', 'Develop the light bishop.', ['Bf5', 'Bg4'], '4...Bf5.'),
        ch('evaluate', '1. b4 e5 2. Bb2 Bxb4 3. Bxe5 Nf6', 'Who is better?', ['Black — faster development', 'White — extra pawn', 'Dead equal', 'White is winning'], 0, 'Black is ahead in development.'),
      ],
    },
  ],
};

export default vsFlank;
