import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const english: Opening = {
  id: 'english',
  name: 'English Opening',
  side: 'white',
  group: 'Flank openings',
  eco: 'A10–A39',
  moves: '1. c4',
  difficulty: 2,
  summary:
    'A flexible flank opening: White controls d5 from the side and fianchettoes the king’s bishop. Often a reversed Sicilian with an extra tempo.',
  ideas: [
    'c4 + Nc3 + g3 + Bg2: total control of the light squares (d5!)',
    'Against ...e5 it is a Sicilian Defence with colours reversed and an extra move',
    'Queenside expansion with a3, Rb1 and b4',
    'Transpositions to 1.d4 openings are always possible',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'eng-b1',
          title: 'Reversed Sicilian: 1...e5',
          intro: 'Against 1...e5 White plays a Sicilian Dragon structure — but with an extra tempo.',
          line: `1. c4 {Controls d5 from the flank. ((d5))} e5 2. Nc3 {More control of d5 and e4.} Nf6 3. g3 {Fianchetto: the bishop will dominate the long diagonal. [[g2b7]]} d5
          4. cxd5 Nxd5 5. Bg2 {Hits the d5-knight.} Nb6 6. Nf3 Nc6 7. O-O Be7 8. d3 O-O 9. a3 {Preparing b4 — queenside expansion.}`,
          summary: 'Reversed Sicilian: g3, Bg2, Nf3, O-O, d3 and then a3 + b4 to gain queenside space.',
        },
        {
          id: 'eng-b2',
          title: 'Symmetrical English',
          intro: 'If Black copies with 1...c5, both sides build the same fianchetto setups. Learn the typical moves.',
          line: `1. c4 c5 {Symmetrical.} 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 {Both long diagonals are contested.} 5. Nf3 e6
          6. O-O Nge7 {The knight doesn’t block the g7-bishop.} 7. d3 O-O 8. Bd2 {Connect rooks and prepare Rb1, a3, b4.} d5`,
          summary: 'In symmetrical lines, small details decide: Rb1 + b4 for White, ...d5 for Black.',
        },
        {
          id: 'eng-b3',
          title: 'vs the Slav setup (1...c6)',
          intro: 'Against ...c6 and ...d5, build a solid Réti-style position with b3 and Bb2.',
          line: `1. c4 c6 2. Nf3 d5 3. e3 Nf6 4. Nc3 e6 5. b3 Nbd7 6. Bb2 Bd6 7. Qc2 O-O 8. Be2 {Flexible: d4 or castling next.}`,
          summary: 'Versus ...c6/...d5, b3 + Bb2 + Qc2 gives a solid, flexible position.',
        },
        {
          id: 'eng-b4',
          title: 'vs ...e6 and ...d5 (Réti style)',
          intro: 'Against a QGD setup, fianchetto both bishops and keep the centre flexible.',
          line: `1. c4 e6 2. Nf3 d5 3. g3 Nf6 4. Bg2 Be7 5. O-O O-O 6. b3 c5 7. Bb2 Nc6 8. e3 {Double fianchetto pressure on d5 and e5.}`,
          summary: 'b3, Bb2 and Bg2: both bishops aim at the centre.',
        },
      ],
      quiz: [
        mv('1. c4 e5', 'Develop to control d5.', 'Nc3', '2.Nc3 adds control over d5.'),
        mv('1. c4 e5 2. Nc3 Nf6', 'Prepare the fianchetto.', ['g3', 'Nf3'], '3.g3 (or 3.Nf3) — the bishop will go to g2.'),
        ch('idea', '1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5', 'What is the English with 1...e5 often called?', ['A reversed Sicilian', 'A reversed French', 'The Stonewall', 'The Catalan'], 0, 'It’s a Sicilian structure with colours reversed — White has an extra tempo.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5', 'Attack the centralised knight.', 'Bg2', '5.Bg2 hits d5.'),
        ch('plan', '1. c4 e5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2 Nb6 6. Nf3 Nc6 7. O-O Be7 8. d3 O-O', 'Which queenside plan does White often choose?', ['a3 and b4 expansion', 'Castling queenside', 'Qa4 and Qxa7', 'Play h4–h5'], 0, 'a3 + b4 gains space and opens the long diagonal further.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'eng-i1',
          title: 'Four Knights: 6...e4 7.Ng5',
          intro: 'A key English line against ...e5. Black gains space with ...e4 and White undermines it with f3.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Bb4 {Pins the knight; Black wants ...Bxc3 and ...e4.} 5. Bg2 O-O 6. O-O e4 {Kicks the knight.}
          7. Ng5 {The knight looks at e4.} Bxc3 8. bxc3 Re8 9. f3 {Hit the e4 pawn: White opens the f-file and frees the g2-bishop.}`,
          summary: 'After ...e4, White undermines the pawn with Ng5 and f3. Doubled c-pawns are compensated by the bishop pair.',
        },
        {
          id: 'eng-i2',
          title: 'Mikenas Attack vs 1...Nf6 & 2...e6',
          intro: 'A sharp try: 3.e4! grabs the centre. After 3...d5 4.e5 the game gets tactical immediately.',
          line: `1. c4 Nf6 2. Nc3 e6 3. e4 {The Mikenas–Carls: grab the centre!} d5 4. e5 {Kick the knight.} d4 {Counter-attack the c3-knight.}
          5. exf6 dxc3 6. bxc3 Qxf6 7. d4 {A big centre; Black has the more compact structure. Rich play ahead.}`,
          summary: 'The Mikenas leads to unbalanced play; White gets a big centre for structure.',
        },
        {
          id: 'eng-i3',
          title: 'Bremen: 2...Bb4',
          intro: 'Black pins the c3-knight. Jump to d5 and gain the bishop pair.',
          line: `1. c4 e5 2. Nc3 Bb4 {Pinning.} 3. Nd5 {Hit the bishop.} Be7 4. d4 exd4 5. Qxd4 Nf6 6. Nxe7 Qxe7 7. Bg5 {Two bishops and more space.}`,
          summary: 'Nd5 against ...Bb4 wins the bishop pair.',
        },
        {
          id: 'eng-i4',
          title: 'vs the Dutch (1...f5)',
          intro: 'Against 1...f5, play Nc3, g3 and the e4 break.',
          line: `1. c4 f5 2. Nc3 Nf6 3. g3 g6 4. Bg2 Bg7 5. d3 O-O 6. e4 {Challenge Black’s f5-pawn.}`,
          summary: 'Versus the Dutch, e4 is the thematic break.',
        },
      ],
      quiz: [
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Bb4 5. Bg2 O-O 6. O-O e4', 'The knight is attacked. Where to?', ['Ng5', 'Ne1'], '7.Ng5 eyes e4; 7.Ne1 is a solid alternative.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Bb4 5. Bg2 O-O 6. O-O e4 7. Ng5 Bxc3 8. bxc3 Re8', 'Undermine the e4 pawn.', 'f3', '9.f3 opens the f-file and frees the bishop.'),
        mv('1. c4 Nf6 2. Nc3 e6', 'Grab the centre.', ['e4', 'd4', 'Nf3'], '3.e4 is the Mikenas; 3.d4 and 3.Nf3 transpose to 1.d4 lines.'),
        ch('evaluate', '1. c4 Nf6 2. Nc3 e6 3. e4 d5 4. e5 d4 5. exf6 dxc3 6. bxc3 Qxf6 7. d4', 'Evaluate.', ['Balanced: big centre vs better structure', 'White is winning', 'Black is winning', 'Dead draw'], 0, 'A dynamically balanced position.'),
        ch('idea', '1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Bb4', 'Why does Black pin with ...Bb4?', ['To take on c3 and support ...e4', 'To trap the queen', 'To castle long', 'To prepare ...b5'], 0, 'Removing the c3-knight helps Black control e4.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'eng-a1',
          title: 'Botvinnik System',
          intro: 'White builds a massive bind with c4, e4, Nc3 and g3. Excellent against King’s Indian and closed setups.',
          line: `1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 {Botvinnik pawn chain: c4 + e4 control d5. ((d5))} d6 6. Nge2 {The knight leaves f2 free for f4.} Nge7
          7. d3 O-O 8. O-O f5 {Black hits the centre.} 9. Nd5 {Use the hole on d5!}`,
          summary: 'Botvinnik system: c4–e4, Nge2, d3, O-O, then f4 or a queenside expansion. The d5 outpost is the jewel.',
        },
        {
          id: 'eng-a2',
          title: 'Against the Hedgehog',
          intro: 'In the symmetrical English, Black often builds the "Hedgehog" (...b6, ...e6, ...d6, ...a6). White grabs space and must not overextend.',
          line: `1. c4 c5 2. Nf3 Nf6 3. Nc3 e6 4. g3 b6 5. Bg2 Bb7 6. O-O Be7 7. d4 cxd4 8. Qxd4 {Central queen, ready for Rd1.} d6
          9. Rd1 {Pressure on d6.} a6 10. b3 Nbd7 11. Bb2 {Both bishops on long diagonals. Black waits for ...b5 or ...d5 breaks.}`,
          summary: 'Hedgehog: White has space; Black waits to strike with ...b5 or ...d5. Prevent those breaks and keep pieces coordinated.',
        },
        {
          id: 'eng-a3',
          title: 'Symmetrical: Rubinstein system',
          intro: 'Black takes on d5 and retreats the knight to c7. Play Nf3, O-O and d3.',
          line: `1. c4 c5 2. Nc3 Nf6 3. g3 d5 4. cxd5 Nxd5 5. Bg2 Nc7 6. Nf3 Nc6 7. O-O e5 8. d3 Be7 9. Nd2 {Nc4 and f4 ideas against the Maróczy-like setup.}`,
          summary: 'Against the Rubinstein system, Nd2–c4 and f4 attack Black’s pawn wall.',
        },
        {
          id: 'eng-a4',
          title: 'Anglo-Grünfeld',
          intro: 'Black plays ...d5 against Nc3. Take, fianchetto, and pressure the queenside.',
          line: `1. c4 Nf6 2. Nc3 d5 3. cxd5 Nxd5 4. g3 g6 5. Bg2 Nb6 6. d3 Bg7 7. Be3 Nc6 8. Rc1 {Pressure down the c-file.}`,
          summary: 'Anglo-Grünfeld: the long diagonal and the c-file are White’s main assets.',
        },
      ],
      quiz: [
        mv('1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7', 'Set up the Botvinnik pawn chain.', 'e4', '5.e4 locks d5 under control.'),
        mv('1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 d6 6. Nge2 Nge7 7. d3 O-O 8. O-O f5', 'Occupy the outpost.', 'Nd5', '9.Nd5 uses the d5 hole.'),
        ch('idea', '1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 d6 6. Nge2', 'Why Nge2 instead of Nf3?', ['To keep the f-pawn free for f4', 'To defend c4', 'To trap the g7 bishop', 'To prepare Qd1–h5 immediately'], 0, 'f2–f4 is a key lever in the Botvinnik.'),
        mv('1. c4 c5 2. Nf3 Nf6 3. Nc3 e6 4. g3 b6 5. Bg2 Bb7 6. O-O Be7 7. d4 cxd4 8. Qxd4 d6', 'Put pressure on d6.', 'Rd1', '9.Rd1 hits the d-pawn.'),
        ch('plan', '1. c4 c5 2. Nf3 Nf6 3. Nc3 e6 4. g3 b6 5. Bg2 Bb7 6. O-O Be7 7. d4 cxd4 8. Qxd4 d6 9. Rd1 a6 10. b3 Nbd7 11. Bb2', 'Which Black breaks must White watch in the Hedgehog?', ['...b5 and ...d5', '...h5 and ...g5', '...f5 and ...e5 only', '...a5 and ...a4'], 0, 'The Hedgehog’s life depends on ...b5 and ...d5.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'eng-p1',
          title: 'Anglo-Indian vs the King’s Indian setup',
          intro: 'When Black plays a King’s Indian setup, White can use the Botvinnik-style e4 structure.',
          line: `1. c4 Nf6 2. Nc3 g6 3. g3 Bg7 4. Bg2 O-O 5. e4 d6 6. Nge2 e5 7. O-O c6 8. d3 a6 {Black prepares ...b5.} 9. h3 b5 {Queenside counterplay.}`,
          summary: 'Anglo-Indian: White plays e4/d3 and often f4; Black reacts with ...c6 and ...b5. Know both plans.',
        },
        {
          id: 'eng-p2',
          title: 'Reversed Dragon: the b4 plan',
          intro: 'In the Four Knights with ...d5, White plays a3 and b4 like a Dragon player — with an extra tempo.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O 9. a3 Be6 10. b4 {Space, and the threat of b5 hitting the c6-knight that guards e5. [[b4b5]]}`,
          summary: 'a3 + b4 + b5 undermines the c6-knight and the e5 pawn — the reversed Dragon’s main idea.',
        },
        {
          id: 'eng-p3',
          title: 'Mikenas: 3...c5 4.e5',
          intro: 'Push e5 and keep the f6-knight away; then strike with d4.',
          line: `1. c4 Nf6 2. Nc3 e6 3. e4 c5 4. e5 Ng8 5. Nf3 Nc6 6. d4 cxd4 7. Nxd4 Nxe5 8. Bf4 {A pawn for a big lead in development.}`,
          summary: 'In the Mikenas 3...c5 line, White gambits e5 for rapid development.',
        },
      ],
      quiz: [
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O 9. a3 Be6', 'Expand on the queenside.', 'b4', '10.b4 threatens b5.'),
        ch('idea', '1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O 9. a3 Be6 10. b4', 'Why is b4–b5 strong here?', ['It hits the c6-knight that defends e5', 'It wins the b6-knight immediately', 'It prepares castling long', 'It opens the h-file'], 0, 'Undermining the defender of e5.'),
        mv('1. c4 Nf6 2. Nc3 g6 3. g3 Bg7 4. Bg2 O-O', 'Set up the Botvinnik-style centre.', ['e4', 'Nf3', 'd4'], '5.e4 is the Anglo-Indian approach.'),
        ch('plan', '1. c4 Nf6 2. Nc3 g6 3. g3 Bg7 4. Bg2 O-O 5. e4 d6 6. Nge2 e5 7. O-O c6 8. d3 a6', 'What is Black preparing?', ['...b5 for queenside counterplay', '...Qh3 mate', '...Bh3 trading bishops only', '...Nh5 and ...Nf4 immediately'], 0, '...b5 is Black’s main queenside lever.'),
        ch('name', '1. c4 c5', 'Name this line.', ['Symmetrical English', 'Reversed Sicilian', 'Anglo-Indian', 'Mikenas Attack'], 0, '1...c5 is the Symmetrical English.'),
      ],
    },
  ],
};

export default english;
