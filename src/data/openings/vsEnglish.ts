import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsEnglish: Opening = {
  id: 'vs-english',
  name: 'Reversed Sicilian (1.c4 e5)',
  side: 'black',
  group: 'vs flank openings',
  eco: 'A20–A29',
  moves: '1. c4 e5',
  difficulty: 2,
  summary:
    'Meet the English with 1...e5 — an Open Sicilian with colours reversed. Play ...Nf6, ...Nc6 and ...d5, or the Closed ...g6 setup with ...f5.',
  ideas: [
    '...d5 frees the position when White plays g3 and Bg2',
    'Against the Closed English, mirror with ...g6, ...Bg7 and play ...f5',
    '...Bb4 pins the c3-knight and fights for e4',
    'Watch the long a8–h1 diagonal — White’s Bg2 hits b7',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'ven-b1',
          title: 'Reversed Dragon',
          intro: 'The main line: ...Nf6, ...Nc6 and ...d5. Retreat the knight to b6.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 {Free the centre.} 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. d3 O-O 9. a3 Be6 {Solid and active.}`,
          summary: 'Reversed Dragon: ...Nf6, ...Nc6, ...d5, ...Nb6, ...Be7, ...O-O, ...Be6.',
        },
        {
          id: 'ven-b2',
          title: 'vs 2.g3',
          intro: 'White fianchettoes first. Strike with ...d5 straight away.',
          line: `1. c4 e5 2. g3 Nf6 3. Bg2 d5 4. cxd5 Nxd5 5. Nc3 Nb6 6. Nf3 Nc6 7. O-O Be7 8. d3 O-O`,
          summary: 'Against 2.g3: ...Nf6 and ...d5.',
        },
        {
          id: 'ven-b3',
          title: 'Bremen: 2...Bb4',
          intro: 'Pin the knight. If Nd5, retreat and play ...d6/...Nf6.',
          line: `1. c4 e5 2. Nc3 Bb4 3. Nd5 Be7 4. d4 d6 5. e4 Nf6 6. Nxe7 Qxe7 {Solid; White has the bishop pair, Black better development.}`,
          summary: '...Bb4 then ...Be7, ...d6, ...Nf6.',
        },
        {
          id: 'ven-b4',
          title: 'vs 2.Nf3: ...e4',
          intro: 'Gain space with tempo on the f3-knight.',
          line: `1. c4 e5 2. Nf3 e4 3. Nd4 Nc6 4. Nxc6 dxc6 5. Nc3 Nf6 6. e3 Bf5 7. Qc2 Qe7`,
          summary: '2...e4 and ...Nc6 give Black easy development.',
        },
      ],
      quiz: [
        mv('1. c4', 'Play the Reversed Sicilian.', 'e5', '1...e5.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3', 'Free the centre.', ['d5', 'Bb4', 'g6'], '4...d5.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2', 'Retreat the knight.', ['Nb6', 'Be6'], '6...Nb6.'),
        mv('1. c4 e5 2. g3', 'Develop and prepare ...d5.', ['Nf6', 'c6', 'Nc6'], '2...Nf6.'),
        mv('1. c4 e5 2. Nf3', 'Gain space with tempo.', ['e4', 'Nc6'], '2...e4.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'ven-i1',
          title: 'Closed English: ...g6 and ...f5',
          intro: 'Mirror White’s setup and play for ...f5.',
          line: `1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. e4 f5 7. Nge2 Nf6 8. O-O O-O`,
          summary: 'Closed: ...g6, ...Bg7, ...d6, ...f5, ...Nf6.',
        },
        {
          id: 'ven-i2',
          title: 'Smyslov: 3...Bb4 4...Bxc3',
          intro: 'Take on c3 and break with ...c6/...d5.',
          line: `1. c4 e5 2. Nc3 Nf6 3. g3 Bb4 4. Bg2 O-O 5. e4 Bxc3 6. bxc3 c6 7. Ne2 d5 8. cxd5 cxd5 9. exd5 Nxd5`,
          summary: 'After ...Bxc3, ...c6 and ...d5 open the centre.',
        },
        {
          id: 'ven-i3',
          title: 'Four Knights: 4.e3',
          intro: 'White plays e3 and Qc2. Trade on c3 and strike with ...d5.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e3 Bb4 5. Qc2 Bxc3 6. Qxc3 Qe7 7. a3 d5`,
          summary: 'Against 4.e3, ...Bb4, ...Bxc3, ...Qe7 and ...d5.',
        },
        {
          id: 'ven-i4',
          title: 'vs 2.e3',
          intro: 'White prepares d4. Take the centre with ...Nf6 and ...d5.',
          line: `1. c4 e5 2. e3 Nf6 3. Nc3 d5 4. cxd5 Nxd5 5. Bc4 Nb6 6. Bb3 c5`,
          summary: 'Against 2.e3, ...d5 and ...c5 grab space.',
        },
      ],
      quiz: [
        mv('1. c4 e5 2. Nc3 Nc6 3. g3', 'Mirror the fianchetto.', ['g6', 'Nf6'], '3...g6.'),
        mv('1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. e4', 'Strike on the kingside.', ['f5', 'Nge7'], '6...f5.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. g3', 'Pin the knight.', ['Bb4', 'd5', 'c6'], '3...Bb4.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e3', 'Pin.', ['Bb4', 'd5'], '4...Bb4.'),
        ch('idea', '1. c4 e5 2. Nc3 Nf6 3. g3 Bb4 4. Bg2 O-O 5. e4 Bxc3 6. bxc3 c6', 'What does ...c6 prepare?', ['...d5 to open the centre', '...b5', '...Qa5', '...Na6'], 0, '...d5 hits the c4/e4 pawns.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'ven-a1',
          title: 'Botvinnik System (e4)',
          intro: 'White builds a Botvinnik wall. Play ...Nge7 and ...f5.',
          line: `1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 d6 6. Nge2 Nge7 7. d3 O-O 8. O-O f5`,
          summary: 'vs Botvinnik: ...Nge7, ...O-O and ...f5.',
        },
        {
          id: 'ven-a2',
          title: 'Four Knights: 4.d4',
          intro: 'White opens the centre. Take, pin and win the e5-square.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. d4 exd4 5. Nxd4 Bb4 6. Bg5 h6 7. Bh4 Bxc3+ 8. bxc3 Ne5`,
          summary: 'After 4.d4, ...exd4, ...Bb4 and ...Ne5 target c4.',
        },
        {
          id: 'ven-a3',
          title: 'Keres: 2.g3 c6',
          intro: 'Prepare ...d5 with ...c6 and gain space with ...e4.',
          line: `1. c4 e5 2. g3 c6 3. Nf3 e4 4. Nd4 d5 5. cxd5 Qxd5 6. Nc2 Nf6 7. Nc3 Qh5`,
          summary: 'Keres: ...c6, ...e4, ...d5 and ...Qh5.',
        },
        {
          id: 'ven-a4',
          title: 'Four Knights: 4.g3 Bb4 and ...e4',
          intro: 'Gain space with ...e4 and break with ...d5.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Bb4 5. Bg2 O-O 6. O-O e4 7. Ng5 Bxc3 8. bxc3 Re8 9. f3 exf3 10. Nxf3 d5`,
          summary: '...Bb4, ...O-O, ...e4, ...Re8 and ...d5.',
        },
      ],
      quiz: [
        mv('1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 d6 6. Nge2', 'Develop the knight.', ['Nge7', 'f5'], '6...Nge7.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. d4', 'Take.', ['exd4', 'e4'], '4...exd4.'),
        mv('1. c4 e5 2. g3', 'Keres move.', ['c6', 'Nf6'], '2...c6.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Bb4 5. Bg2 O-O 6. O-O', 'Gain space.', ['e4', 'Re8'], '6...e4.'),
        ch('plan', '1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e4 d6 6. Nge2 Nge7 7. d3 O-O 8. O-O', 'What is Black’s main break?', ['...f5', '...b5', '...d5', '...h5'], 0, '...f5 challenges e4.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'ven-p1',
          title: 'Reversed Dragon: 9.b4',
          intro: 'White expands on the queenside. Hold with ...f6, ...a5 and ...Nd4.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. a3 O-O 9. b4 Be6 10. Rb1 f6 11. d3 a5 12. b5 Nd4`,
          summary: 'Against b4–b5, ...a5 and ...Nd4 hold the queenside.',
        },
        {
          id: 'ven-p2',
          title: 'vs 4.e4 (Four Knights)',
          intro: 'White grabs space with e4. Pin, develop and jump to d4.',
          line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e4 Bb4 5. d3 d6 6. g3 Bg4 7. Bg2 Nd4`,
          summary: '...Bb4, ...d6, ...Bg4 and ...Nd4 — active pieces.',
        },
        {
          id: 'ven-p3',
          title: '3...f5: the Dutch-English',
          intro: 'An aggressive answer to 3.Nf3: ...f5 and ...e4.',
          line: `1. c4 e5 2. Nc3 Nc6 3. Nf3 f5 4. d4 e4 5. Bg5 {This works only because Bxd8 would answer ...exf3.} Be7 {Break the pin on the queen. (5...Nf6? 6.e3?? would allow ...exf3, but White replies 6.Nd2 or Nh4.)} 6. Bxe7 Ncxe7 {Recapture with the queenside knight, so the g8-knight can still come to f6.} 7. Ng5 h6 {Kick the knight before it settles on e6.} 8. Nh3 Nf6 {Develop and protect e4; Black's kingside space is the plus of this setup.}`,
          summary: '...f5 and ...e4 gain kingside space. If White pins with Bg5, break it with ...Be7.',
        },
      ],
      quiz: [
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. a3 O-O 9. b4', 'Develop with a plan.', ['Be6', 'a5'], '9...Be6.'),
        mv('1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e4', 'Pin.', ['Bb4', 'Bc5'], '4...Bb4.'),
        mv('1. c4 e5 2. Nc3 Nc6 3. Nf3', 'Aggressive pawn move.', ['f5', 'Nf6', 'g6'], '3...f5.'),
        mv('1. c4 e5 2. Nc3 Nc6 3. Nf3 f5 4. d4', 'Gain space.', ['e4', 'exd4'], '4...e4.'),
        ch('idea', '1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 d5 5. cxd5 Nxd5 6. Bg2 Nb6 7. O-O Be7 8. a3 O-O 9. b4 Be6 10. Rb1 f6', 'Why ...f6?', ['Support e5 and stop Ng5 ideas', 'Prepare ...g5', 'Open the f-file', 'Defend d6'], 0, '...f6 solidifies e5.'),
      ],
    },
  ],
};

export default vsEnglish;
