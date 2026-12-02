import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsIndian: Opening = {
  id: 'vs-indian',
  name: '1.d4 Nf6 2.c4: vs the Indian Defences',
  side: 'white',
  group: '1.d4 openings',
  eco: 'A45–E99',
  moves: '1. d4 Nf6 2. c4',
  difficulty: 3,
  summary:
    'Your Queen’s Gambit when Black answers 1...Nf6: how to play against the King’s Indian, Grünfeld, Nimzo, Queen’s Indian, Bogo, Old Indian, Benoni, Benko and Budapest.',
  ideas: [
    'Against ...g6: Nc3, e4 and Nf3 — take the full centre',
    'Against ...e6: Nc3 for the Nimzo, Nf3 for the Queen’s Indian/Bogo',
    'Against ...c5: d5 and a space advantage (Benoni structures)',
    'Against the Budapest (...e5): dxe5 and Bf4 keep the pawn for a while',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'vid-b1',
          title: 'King’s Indian: Classical',
          intro: 'Build the classical centre with e4, Nf3 and Be2. After ...e5 close the centre with d5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 {The big centre.} d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 {Close the centre and play on the queenside.} Ne7
          9. Ne1 {Heading to d3 to support c5.} Nd7 10. Be3 f5 11. f3 {Hold e4.}`,
          summary: 'KID Classical: e4, Nf3, Be2, O-O, d5 then c5 on the queenside.',
        },
        {
          id: 'vid-b2',
          title: 'Grünfeld: Exchange with Rb1',
          intro: 'Against ...d5, take on d5, play e4 and keep a big centre.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 {Protects b2 and eyes b7.} O-O 9. Be2 cxd4 10. cxd4 Qa5+ 11. Bd2 Qxa2 12. O-O {A pawn for a strong centre and initiative.}`,
          summary: 'Exchange Grünfeld: cxd5, e4, Nf3, Rb1, Be2 — the centre is White’s trump.',
        },
        {
          id: 'vid-b3',
          title: 'Nimzo-Indian: Rubinstein 4.e3',
          intro: 'Against 3...Bb4 play the solid e3, Bd3 and Nf3.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O dxc4 8. Bxc4 Nc6 9. a3 Bxc3 10. bxc3 Qc7 11. Bd3 e5 12. Qc2`,
          summary: 'Rubinstein: e3, Bd3, Nf3, O-O, a3 — the bishop pair for the long run.',
        },
        {
          id: 'vid-b4',
          title: 'Old Indian (2...d6)',
          intro: 'Black plays ...d6 and ...e5 without the fianchetto. Take space with e4.',
          line: `1. d4 Nf6 2. c4 d6 3. Nc3 Nbd7 4. e4 e5 5. Nf3 c6 6. Be2 Be7 7. O-O O-O 8. Re1 {More space; Bf1 and Rb1–b4 later.}`,
          summary: 'Old Indian: e4, Nf3, Be2, O-O — a pleasant space advantage.',
        },
        {
          id: 'vid-b5',
          title: 'Old Indian with ...c6',
          intro: 'Black plays ...d6 and ...c6 (often via 1...d6). Take the centre and develop.',
          line: `1. d4 Nf6 2. c4 d6 3. Nc3 c6 4. e4 {Full centre.} e5 5. Nf3 Nbd7 6. Be2 Be7 7. O-O O-O`,
          summary: 'Against ...d6/...c6: e4, Nf3, Be2, O-O — more space.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7', 'Take the centre.', 'e4', '4.e4.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6', 'Close the centre.', 'd5', '8.d5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5', 'Exchange on d5.', 'cxd5', '4.cxd5.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4', 'Play the Rubinstein.', ['e3', 'Qc2'], '4.e3 (4.Qc2 is also good).'),
        ch('name', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4', 'Which defence is this?', ['Nimzo-Indian', 'Queen’s Indian', 'Bogo-Indian', 'King’s Indian'], 0, '3...Bb4 after 3.Nc3 is the Nimzo.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'vid-i1',
          title: 'Modern Benoni',
          intro: 'Against ...c5 push d5 and use the central majority with e4 and Nd2–c4.',
          line: `1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. Nf3 Bg7 8. Be2 O-O 9. O-O Re8 10. Nd2 {Nc4 and f3; e5 is the dream.}`,
          summary: 'Benoni: d5, e4, Nf3, Be2, O-O, Nd2–c4.',
        },
        {
          id: 'vid-i2',
          title: 'Benko Gambit: accept',
          intro: 'Take the b-pawn, give back the a-pawn and castle by hand with g3/Kg2.',
          line: `1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. bxa6 Bxa6 6. Nc3 d6 7. e4 Bxf1 8. Kxf1 g6 9. g3 Bg7 10. Kg2 O-O 11. Nf3 {A pawn up; Black has queenside pressure.}`,
          summary: 'Benko accepted: e4, Kxf1, g3, Kg2 — keep the extra pawn.',
        },
        {
          id: 'vid-i3',
          title: 'Budapest Gambit',
          intro: 'Take on e5 and defend it with Bf4 and Nf3.',
          line: `1. d4 Nf6 2. c4 e5 3. dxe5 Ng4 4. Bf4 Nc6 5. Nf3 Bb4+ 6. Nbd2 Qe7 7. e3 Ngxe5 8. Nxe5 Nxe5 9. Be2 O-O 10. O-O {Pawns are level but White has more space.}`,
          summary: 'Budapest: dxe5, Bf4, Nf3, Nbd2, e3 — solid and comfortable.',
        },
        {
          id: 'vid-i4',
          title: 'Queen’s Indian: 4.g3 Ba6 5.b3',
          intro: 'Against ...b6, fianchetto and defend c4 with b3.',
          line: `1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3 Ba6 5. b3 Bb4+ 6. Bd2 Be7 7. Bg2 c6 8. Bc3 d5 9. Nbd2 Nbd7 10. O-O O-O`,
          summary: 'QID: g3, b3, Bd2–c3, Bg2, Nbd2 and O-O.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 c5', 'Gain space.', 'd5', '3.d5.'),
        mv('1. d4 Nf6 2. c4 c5 3. d5 b5', 'Accept the Benko.', 'cxb5', '4.cxb5.'),
        mv('1. d4 Nf6 2. c4 e5', 'Accept the Budapest.', 'dxe5', '3.dxe5.'),
        mv('1. d4 Nf6 2. c4 e5 3. dxe5 Ng4', 'Defend e5.', ['Bf4', 'Nf3'], '4.Bf4.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3 Ba6', 'Defend c4.', ['b3', 'Qa4', 'Qc2'], '5.b3.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'vid-a1',
          title: 'King’s Indian: Sämisch',
          intro: 'f3 and Be3: rock-solid centre and a kingside attack later.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Be3 c5 7. Nge2 Nc6 8. d5 Ne5 9. Ng3`,
          summary: 'Sämisch: f3, Be3, Nge2 — then Qd2 and h4–h5.',
        },
        {
          id: 'vid-a2',
          title: 'Bogo-Indian (3...Bb4+)',
          intro: 'Block with Bd2 and fianchetto.',
          line: `1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+ 4. Bd2 Qe7 5. g3 Nc6 6. Nc3 Bxc3 7. Bxc3 Ne4 8. Rc1 O-O 9. Bg2`,
          summary: 'Bogo: Bd2, g3, Nc3, Bg2 — the bishop pair.',
        },
        {
          id: 'vid-a3',
          title: 'Grünfeld: 4.Bf4',
          intro: 'A safer system against the Grünfeld.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7 5. e3 c5 6. dxc5 Qa5 7. Rc1 dxc4 8. Bxc4 O-O 9. Nf3 Qxc5 10. Bb3 Nc6 11. O-O Qa5 12. h3`,
          summary: '4.Bf4 and e3 avoid main-line theory.',
        },
        {
          id: 'vid-a4',
          title: 'Nimzo: 4.Qc2',
          intro: 'Avoid doubled pawns with Qc2.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O 5. a3 Bxc3+ 6. Qxc3 d5 7. Nf3 dxc4 8. Qxc4 b6 9. Bf4 Ba6 10. Qc2`,
          summary: '4.Qc2 + a3 wins the bishop pair without structural damage.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6', 'Play the Sämisch.', ['f3', 'Nf3'], '5.f3.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+', 'Block the check.', ['Bd2', 'Nbd2'], '4.Bd2.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O', 'Ask the bishop.', 'a3', '5.a3.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2', 'Why 4.Qc2?', ['Recapture on c3 with the queen, avoiding doubled pawns', 'Attack h7', 'Prepare O-O-O only', 'Defend d4'], 0, 'No doubled pawns after ...Bxc3.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5', 'A quieter system.', ['Bf4', 'cxd5'], '4.Bf4.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'vid-p1',
          title: 'King’s Indian: Bayonet (9.b4)',
          intro: 'Attack on the queenside immediately with b4.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4 Nh5 10. Re1 f5 11. Ng5 Nf6 12. Bf3 c6 13. Be3`,
          summary: 'Bayonet: b4, c5 and pressure down the c-file.',
        },
        {
          id: 'vid-p2',
          title: 'Benoni: Taimanov (8.Bb5+)',
          intro: 'The most dangerous anti-Benoni plan: f4 and Bb5+.',
          line: `1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. f4 Bg7 8. Bb5+ Nfd7 9. a4 O-O 10. Nf3 Na6 11. O-O`,
          summary: 'Taimanov: f4, Bb5+ and e5 — a strong attack.',
        },
        {
          id: 'vid-p3',
          title: 'QGD Exchange with f3',
          intro: 'If Black transposes to the QGD, play the Carlsbad with Nge2 and f3.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 d5 4. cxd5 exd5 5. Bg5 c6 6. e3 Be7 7. Qc2 Nbd7 8. Bd3 O-O 9. Nge2 Re8 10. O-O Nf8 11. f3 {Preparing e4.}`,
          summary: 'Carlsbad with Nge2 + f3: the central e4 break.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7', 'Play the Bayonet.', ['b4', 'Ne1'], '9.b4.'),
        mv('1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. f4 Bg7', 'Check!', 'Bb5+', '8.Bb5+.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 d5 4. cxd5 exd5 5. Bg5 c6 6. e3 Be7 7. Qc2 Nbd7 8. Bd3 O-O 9. Nge2 Re8 10. O-O Nf8', 'Prepare e4.', 'f3', '11.f3.'),
        ch('plan', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4', 'What is White’s plan?', ['c5 and queenside play', 'Kingside attack with g4', 'Trade queens', 'Play f4 immediately'], 0, 'Queenside expansion.'),
        ch('idea', '1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4 g6 7. f4 Bg7 8. Bb5+', 'Why Bb5+?', ['Disrupt Black’s development before e5', 'Win a piece', 'Prepare O-O-O', 'Trade the light bishop only'], 0, 'After ...Nfd7, e5 is harder to stop.'),
      ],
    },
  ],
};

export default vsIndian;
