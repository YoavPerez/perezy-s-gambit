import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsModern: Opening = {
  id: 'vs-modern',
  name: 'vs the Modern (1...g6)',
  side: 'white',
  group: '1.d4 openings',
  eco: 'A40–A42, B06',
  moves: '1. d4 g6',
  difficulty: 2,
  summary:
    'Black fianchettoes before committing. Take the whole centre with e4 (or c4 for a King’s Indian), then attack with Be3, Qd2 and h4 or keep a classical edge.',
  ideas: [
    'Grab the centre with e4 and Nc3',
    'The 150 Attack: Be3, Qd2, f3/h4 and Bh6',
    'Against ...c6/...d5 (Gurgenidze), use h3 and simple development',
    'With c4 you get a King’s Indian on your terms',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'vmd-b1',
          title: 'The 150 Attack',
          intro: 'Be3, Qd2 and kingside pawn advances against Black’s king.',
          line: `1. d4 g6 2. e4 {Take the centre.} Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. f3 b5 7. h4 {Attack!} h5 8. Nh3 {Heading to g5.}`,
          summary: '150 Attack: e4, Nc3, Be3, Qd2, f3, h4.',
        },
        {
          id: 'vmd-b2',
          title: '2.c4: King’s Indian setup',
          intro: 'Play c4 and Nc3; if Black plays ...Nf6 you get a Classical King’s Indian.',
          line: `1. d4 g6 2. c4 Bg7 3. Nc3 d6 4. e4 Nf6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7`,
          summary: 'c4 + e4 gives the big KID centre.',
        },
        {
          id: 'vmd-b3',
          title: 'Gurgenidze (…c6, …d5)',
          intro: 'Black hits e4 with ...c6 and ...d5. Keep it simple with h3 and Nf3.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 c6 4. Nf3 d5 5. h3 dxe4 6. Nxe4 Nf6 7. Nxf6+ Bxf6 8. Bc4 O-O 9. O-O`,
          summary: 'Against ...c6/...d5, h3 and Bc4 give easy development.',
        },
        {
          id: 'vmd-b4',
          title: 'Classical: Nf3 and Be2',
          intro: 'A calm approach: develop and castle, then play a4 or Re1.',
          line: `1. d4 g6 2. e4 Bg7 3. Nf3 d6 4. Be2 Nf6 5. Nc3 O-O 6. O-O c6 7. a4`,
          summary: 'Classical: Nf3, Be2, Nc3, O-O and a4.',
        },
      ],
      quiz: [
        mv('1. d4 g6', 'Take the centre.', ['e4', 'c4'], '2.e4.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6', 'Start the 150 Attack.', ['Be3', 'Nf3', 'f4'], '4.Be3.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6', 'Connect queen and bishop.', 'Qd2', '5.Qd2.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 c6 4. Nf3 d5', 'Prevent ...Bg4.', ['h3', 'exd5', 'e5'], '5.h3.'),
        ch('plan', '1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2', 'What does White want?', ['Bh6 to trade the g7-bishop, then attack', 'Castle short and wait', 'Push b4', 'Trade queens'], 0, 'Bh6 removes Black’s best defender.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'vmd-i1',
          title: '150 Attack vs ...c6 and ...b5',
          intro: 'Black plays on the queenside. Develop with Bd3 and Nf3.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 c6 5. Qd2 b5 6. Bd3 Nd7 7. Nf3 e5 8. O-O`,
          summary: 'Against ...c6/...b5, simple development is enough.',
        },
        {
          id: 'vmd-i2',
          title: '...c5: gain space with e5',
          intro: 'If Black hits d4 with ...c5, build a French-like centre with e5.',
          line: `1. d4 g6 2. e4 Bg7 3. Nf3 c5 4. c3 cxd4 5. cxd4 d5 6. e5 Nc6 7. Nc3 Bg4 8. Be2`,
          summary: 'c3 and e5: a big space advantage.',
        },
        {
          id: 'vmd-i3',
          title: 'Averbakh-style ...e5',
          intro: 'Black strikes with ...e5. Take and use the open d-file.',
          line: `1. d4 g6 2. c4 Bg7 3. Nc3 d6 4. e4 e5 5. Nf3 exd4 6. Nxd4 Nc6 7. Be3 Nge7 8. Be2 O-O 9. O-O f5 10. Qd2 {Keep the tension. (10.exf5?! frees Black's pieces.) White's lead in space and development counts more.}`,
          summary: 'Against ...e5, exchange on d4 and use the Maróczy-like bind. Meet ...f5 with Qd2, not exf5.',
        },
        {
          id: 'vmd-i4',
          title: 'Two Knights: 4...Nd7',
          intro: 'Black delays ...Nf6. Bc4 and Bg5 put pieces on active squares.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Nf3 Nd7 5. Bc4 e6 6. O-O Ne7 7. Bg5 h6 8. Be3`,
          summary: 'Bc4, O-O and Bg5 keep pressure on Black’s cramped position.',
        },
      ],
      quiz: [
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 c6 5. Qd2 b5', 'Develop the bishop.', ['Bd3', 'f3'], '6.Bd3.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nf3 c5', 'Support d4.', ['c3', 'd5'], '4.c3.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nf3 c5 4. c3 cxd4 5. cxd4 d5', 'Gain space.', ['e5', 'exd5'], '6.e5.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Nf3 Nd7', 'Aim at f7.', ['Bc4', 'Be2'], '5.Bc4.'),
        ch('idea', '1. d4 g6 2. e4 Bg7 3. Nf3 c5 4. c3', 'Why 4.c3?', ['To recapture on d4 with a pawn', 'To prepare Qb3', 'To stop ...Nc6', 'To play b4'], 0, 'cxd4 keeps the big centre.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'vmd-a1',
          title: '150 Attack with long castling',
          intro: 'Against ...a6/...b5, castle long and push e5.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. O-O-O b5 7. f4 Bb7 8. e5! {Strike in the centre at once. (8.Nf3? b4! and e4 falls.)} b4 9. Nce2 {The knight retreats and can come back via g3 or f4.} e6 10. Qxb4 {Win the pawn: Black's queenside play has cost material.}`,
          summary: 'O-O-O, f4 and an immediate e5 — a direct attack. Don’t play Nf3 first, or ...b4 wins e4.',
        },
        {
          id: 'vmd-a2',
          title: 'Austrian setup (f4)',
          intro: 'The most aggressive approach: f4, Nf3 and e5.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. f4 Nf6 5. Nf3 O-O 6. Bd3 Na6 7. O-O c5 8. d5`,
          summary: 'Austrian: f4, Nf3, Bd3, O-O and d5 or e5.',
        },
        {
          id: 'vmd-a3',
          title: '2.c4 ...c5: Benoni structure',
          intro: 'Against ...c5, push d5 and build the centre.',
          line: `1. d4 g6 2. c4 Bg7 3. Nc3 c5 4. d5 d6 5. e4 Nf6 6. Nf3 O-O 7. Be2 e6 8. O-O`,
          summary: 'A Benoni with an extra centre pawn for White.',
        },
        {
          id: 'vmd-a4',
          title: '2...d6: Pirc with f3 and O-O-O',
          intro: 'If Black plays ...d6 and ...Nf6, use the f3/Be3/Qd2 plan.',
          line: `1. d4 g6 2. e4 d6 3. Nc3 Nf6 4. f3 Bg7 5. Be3 O-O 6. Qd2 c6 7. O-O-O b5 8. h4`,
          summary: 'Yugoslav-style attack: f3, Be3, Qd2, O-O-O and h4.',
        },
      ],
      quiz: [
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7', 'Castle long.', ['O-O-O', 'f4', 'f3'], '6.O-O-O.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6', 'Play the Austrian.', ['f4', 'Be3', 'Nf3'], '4.f4.'),
        mv('1. d4 g6 2. c4 Bg7 3. Nc3 c5', 'Gain space.', 'd5', '4.d5.'),
        mv('1. d4 g6 2. e4 d6 3. Nc3 Nf6 4. f3 Bg7 5. Be3 O-O 6. Qd2 c6 7. O-O-O b5', 'Start the attack.', ['Bh6', 'h4', 'g4'], '8.Bh6! trades Black’s best defender, the g7-bishop; h4–h5 follows.'),
        ch('evaluate', '1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6 5. Qd2 Nd7 6. O-O-O b5 7. f4 Bb7 8. e5 b4 9. Nce2 e6 10. Qxb4', 'Who is better?', ['White', 'Black', 'Nobody', 'It’s a forced draw'], 0, 'White has won the b4-pawn and keeps a strong centre.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'vmd-p1',
          title: 'Gurgenidze: 4.f4',
          intro: 'Gain space with f4 and e5 against ...c6/...d5.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 c6 4. f4 d5 5. e5 h5 6. Nf3 Bg4 7. Be3 Nh6 8. h3`,
          summary: 'Against the Gurgenidze, f4 + e5 locks Black’s pieces out.',
        },
        {
          id: 'vmd-p2',
          title: 'Tiger: ...a6 and ...b6',
          intro: 'Stop ...b5 with a4 and keep the attack.',
          line: `1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6 5. a4 b6 6. Qd2 Bb7 7. f3 Nd7 8. Nh3`,
          summary: 'a4 stops Black’s queenside play; Nh3–f2 or g5 next.',
        },
        {
          id: 'vmd-p3',
          title: '2.Nf3 and c4: Bayonet KID',
          intro: 'A KID by transposition with the Bayonet b4.',
          line: `1. d4 g6 2. Nf3 Bg7 3. c4 d6 4. Nc3 Nf6 5. e4 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4`,
          summary: 'Bayonet: b4 and c5 on the queenside.',
        },
      ],
      quiz: [
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 c6', 'Gain space.', ['f4', 'Nf3', 'Be3'], '4.f4.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 c6 4. f4 d5', 'Push.', 'e5', '5.e5.'),
        mv('1. d4 g6 2. e4 Bg7 3. Nc3 d6 4. Be3 a6', 'Stop ...b5.', ['a4', 'Qd2'], '5.a4.'),
        mv('1. d4 g6 2. Nf3 Bg7 3. c4 d6 4. Nc3 Nf6 5. e4 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7', 'Bayonet!', ['b4', 'Ne1'], '9.b4.'),
        ch('idea', '1. d4 g6 2. e4 Bg7 3. Nc3 c6 4. f4 d5 5. e5', 'What is White’s structure goal?', ['Lock the centre and cramp Black', 'Open the f-file', 'Trade queens', 'Win the d5 pawn'], 0, 'e5 + f4 cramp Black.'),
      ],
    },
  ],
};

export default vsModern;
