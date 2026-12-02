import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsOldBenoni: Opening = {
  id: 'vs-old-benoni',
  name: 'vs the Old Benoni (1...c5)',
  side: 'white',
  group: '1.d4 openings',
  eco: 'A43–A44',
  moves: '1. d4 c5',
  difficulty: 2,
  summary:
    'When Black answers 1.d4 with 1...c5, choose between the space-grabbing 2.d5 (with e4 and Nc3) and the simple 2.dxc5. Both lead to comfortable positions.',
  ideas: [
    '2.d5 gains space; follow with e4, Nc3 and Nf3',
    'Against ...e5 (Czech structure) play on the queenside with a4 and Nc4, or kingside with g4',
    '2.dxc5 is simple: Black spends time regaining the pawn',
    'The c4 square and the e4–e5 break are White’s main assets',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'vob-b1',
          title: '2.d5 e5: the Czech Benoni structure',
          intro: 'Black blocks the centre. Trade light bishops and play on the queenside.',
          line: `1. d4 c5 2. d5 {Gain space.} e5 3. e4 d6 4. Nc3 Be7 5. Bb5+ {Trade Black’s good bishop.} Bd7 6. Bxd7+ Qxd7 7. a4 {Stop ...b5.} Nf6 8. Nf3 O-O 9. O-O Na6 10. Nd2 {Nc4 next.}`,
          summary: 'Czech Benoni: Bb5+ trade, a4, Nd2–c4.',
        },
        {
          id: 'vob-b2',
          title: '2.d5 d6 and ...g6',
          intro: 'Black fianchettoes. Build a classical centre.',
          line: `1. d4 c5 2. d5 d6 3. e4 Nf6 4. Nc3 g6 5. Nf3 Bg7 6. Be2 O-O 7. O-O e6 8. Re1 exd5 9. exd5 {A space advantage.}`,
          summary: 'e4, Nc3, Nf3, Be2, O-O — the full centre.',
        },
        {
          id: 'vob-b3',
          title: '2.d5 Nf6 3.c4: Modern Benoni',
          intro: 'Transpose to the Modern Benoni with c4.',
          line: `1. d4 c5 2. d5 Nf6 3. c4 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. Nf3 Bg7 8. Be2 O-O 9. O-O`,
          summary: 'Classical Benoni: e4, Nf3, Be2, O-O and Nd2–c4.',
        },
        {
          id: 'vob-b4',
          title: '2.dxc5: the simple capture',
          intro: 'Take the pawn and develop. Black must spend time regaining it.',
          line: `1. d4 c5 2. dxc5 {Simple.} e6 3. Nf3 Bxc5 4. e3 Nf6 5. c4 O-O 6. a3 d5 7. b4 {Queenside space with tempo.} Be7 8. Bb2`,
          summary: '2.dxc5, e3, c4, a3, b4 and Bb2 — easy development.',
        },
      ],
      quiz: [
        mv('1. d4 c5', 'Gain space.', ['d5', 'dxc5'], '2.d5 (or 2.dxc5).'),
        mv('1. d4 c5 2. d5 e5', 'Take the centre.', 'e4', '3.e4.'),
        mv('1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 Be7', 'Trade the light bishops.', ['Bb5+', 'Nf3'], '5.Bb5+.'),
        mv('1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 Be7 5. Bb5+ Bd7 6. Bxd7+ Qxd7', 'Stop ...b5.', ['a4', 'Nf3'], '7.a4.'),
        ch('name', '1. d4 c5 2. d5 e5', 'What is this structure called?', ['Czech Benoni', 'Modern Benoni', 'Benko', 'Maróczy'], 0, 'd5/e4 vs c5/e5/d6 is the Czech Benoni.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'vob-i1',
          title: '2.dxc5 Qa5+',
          intro: 'Black regains the pawn with the queen. Develop with tempo.',
          line: `1. d4 c5 2. dxc5 Qa5+ 3. Nc3 Qxc5 4. e4 d6 5. Nf3 Nf6 6. Be3 {Hitting the queen.} Qa5 7. Bd3`,
          summary: 'After ...Qa5+ and ...Qxc5, Be3 gains time on the queen.',
        },
        {
          id: 'vob-i2',
          title: '2.dxc5 Na6',
          intro: 'Black regains with the knight. Build a centre with e4.',
          line: `1. d4 c5 2. dxc5 Na6 3. e4 Nxc5 4. Nc3 e6 5. Nf3 d6 6. Bb5+ Bd7 7. Bxd7+ {Trade first. (7.O-O? Bxb5 8.Nxb5 Nxe4 wins the e4-pawn.)} Qxd7 8. Qe2 {Protect e4 and prepare Be3 and O-O-O or O-O.}`,
          summary: 'Against ...Na6, e4, Nc3 and Bb5+ develop smoothly; trade on d7 before castling so e4 stays protected.',
        },
        {
          id: 'vob-i3',
          title: 'Czech Benoni: trading dark bishops',
          intro: 'Black trades the bad bishop with ...Bg5. Recapture with the rook.',
          line: `1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 a6 5. a4 Be7 6. Nf3 Bg4 7. Be2 Bxf3 8. Bxf3 Bg5 9. O-O Bxc1 10. Rxc1`,
          summary: 'After the trades White keeps more space and the better minor pieces; Nc4 and b4 come next.',
        },
        {
          id: 'vob-i4',
          title: '2.d5 e6: open the e-file',
          intro: 'Black challenges d5 immediately. Recapture with the e-pawn.',
          line: `1. d4 c5 2. d5 e6 3. e4 exd5 4. exd5 d6 5. Nc3 Nf6 6. Nf3 Be7 7. Bb5+ Bd7 8. Qe2 {Pressure on the e-file.}`,
          summary: 'After ...e6 exd5 exd5, the e-file and d5 outpost are White’s.',
        },
      ],
      quiz: [
        mv('1. d4 c5 2. dxc5 Qa5+', 'Block and develop.', ['Nc3', 'Qd2', 'c3', 'Bd2'], '3.Nc3.'),
        mv('1. d4 c5 2. dxc5 Qa5+ 3. Nc3 Qxc5 4. e4 d6 5. Nf3 Nf6', 'Hit the queen.', 'Be3', '6.Be3.'),
        mv('1. d4 c5 2. dxc5 Na6', 'Take the centre.', ['e4', 'Nf3'], '3.e4.'),
        mv('1. d4 c5 2. d5 e6 3. e4 exd5', 'Recapture.', 'exd5', '4.exd5.'),
        mv('1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 a6', 'Stop ...b5.', 'a4', '5.a4.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'vob-a1',
          title: 'Czech Benoni with ...g6',
          intro: 'Black fianchettoes. Trade bishops with Bb5+ and play a4.',
          line: `1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 g6 5. Nf3 Bg7 6. Bb5+ Bd7 7. a4 Ne7 8. O-O O-O`,
          summary: 'Bb5+ removes Black’s good bishop.',
        },
        {
          id: 'vob-a2',
          title: '2.dxc5 e6 3...d5: queen trade',
          intro: 'If Black hits c4 with ...d5, trade queens into an easy endgame.',
          line: `1. d4 c5 2. dxc5 e6 3. Nf3 Bxc5 4. e3 d5 5. c4 dxc4 6. Qxd8+ Kxd8 7. Bxc4 {Black’s king has lost castling.}`,
          summary: 'A pleasant endgame — Black’s king stays in the centre.',
        },
        {
          id: 'vob-a3',
          title: 'Benoni with ...Ne7',
          intro: 'Black develops the knight to e7. Castle and prepare e5.',
          line: `1. d4 c5 2. d5 e6 3. c4 exd5 4. cxd5 d6 5. Nc3 g6 6. e4 Bg7 7. Nf3 Ne7 8. Be2 O-O 9. O-O`,
          summary: 'Standard Benoni plan: castle, Nd2–c4 and e5.',
        },
        {
          id: 'vob-a4',
          title: 'Taimanov-style f4 attack',
          intro: 'Against the Benoni structure, f4 and Bb5+ prepare e5.',
          line: `1. d4 c5 2. d5 Nf6 3. Nc3 d6 4. e4 g6 5. f4 Bg7 6. Bb5+ Nfd7 7. a4 O-O 8. Nf3`,
          summary: 'f4 + Bb5+ + e5 — the most aggressive set-up.',
        },
      ],
      quiz: [
        mv('1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 g6 5. Nf3 Bg7', 'Trade bishops.', 'Bb5+', '6.Bb5+.'),
        mv('1. d4 c5 2. dxc5 e6 3. Nf3 Bxc5 4. e3 d5 5. c4 dxc4', 'Trade queens.', 'Qxd8+', '6.Qxd8+.'),
        mv('1. d4 c5 2. d5 Nf6 3. Nc3 d6 4. e4 g6', 'Aggressive pawn move.', ['f4', 'Nf3'], '5.f4.'),
        ch('plan', '1. d4 c5 2. d5 Nf6 3. Nc3 d6 4. e4 g6 5. f4 Bg7 6. Bb5+', 'What is White preparing?', ['The e4–e5 break', 'Queenside castling', 'b4', 'A queen trade'], 0, 'e5 is the main idea.'),
        ch('evaluate', '1. d4 c5 2. dxc5 e6 3. Nf3 Bxc5 4. e3 d5 5. c4 dxc4 6. Qxd8+ Kxd8 7. Bxc4', 'Who is better?', ['White — Black’s king is stuck in the centre', 'Black — better development', 'Equal and dead', 'Black is a pawn up'], 0, 'A small but pleasant edge for White.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'vob-p1',
          title: 'Czech Benoni: kingside expansion',
          intro: 'With h3 and g4, White takes space and takes away Black’s ...f5 break.',
          line: `1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 Nf6 5. Nf3 Be7 6. h3 O-O 7. g4 {Stops ...Nh5 and ...f5.} Na6 8. Bd3 Nc7 9. a4`,
          summary: 'h3 + g4 kills Black’s kingside counterplay.',
        },
        {
          id: 'vob-p2',
          title: '2.dxc5 Qa5+ 3.Qd2',
          intro: 'Offer a queen trade instead of developing the knight.',
          line: `1. d4 c5 2. dxc5 Qa5+ 3. Qd2 Qxc5 4. Nc3 Nf6 5. e4 d6 6. Nf3`,
          summary: '3.Qd2 is a quieter alternative to Nc3.',
        },
        {
          id: 'vob-p3',
          title: 'Modern Benoni via 2...d6',
          intro: 'Black aims for a Benoni. Play c4, e4 and Nd2.',
          line: `1. d4 c5 2. d5 d6 3. c4 g6 4. Nc3 Bg7 5. e4 Nf6 6. Nf3 O-O 7. Be2 e6 8. O-O exd5 9. cxd5 Re8 10. Nd2`,
          summary: 'Classical Benoni: Nd2–c4 and f3 to support e4–e5.',
        },
      ],
      quiz: [
        mv('1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 Nf6 5. Nf3 Be7 6. h3 O-O', 'Take kingside space.', 'g4', '7.g4.'),
        mv('1. d4 c5 2. dxc5 Qa5+', 'Offer a queen trade.', ['Qd2', 'Nc3'], '3.Qd2.'),
        mv('1. d4 c5 2. d5 d6 3. c4 g6 4. Nc3 Bg7', 'Take the centre.', 'e4', '5.e4.'),
        ch('idea', '1. d4 c5 2. d5 e5 3. e4 d6 4. Nc3 Nf6 5. Nf3 Be7 6. h3 O-O 7. g4', 'What does g4 prevent?', ['...Nh5 and ...f5', '...b5', '...Qa5', '...Na6'], 0, 'g4 stops Black’s kingside play.'),
        ch('plan', '1. d4 c5 2. d5 d6 3. c4 g6 4. Nc3 Bg7 5. e4 Nf6 6. Nf3 O-O 7. Be2 e6 8. O-O exd5 9. cxd5 Re8 10. Nd2', 'Where does the d2-knight go?', ['c4', 'b3', 'f1', 'e4'], 0, 'Nc4 pressures d6.'),
      ],
    },
  ],
};

export default vsOldBenoni;
