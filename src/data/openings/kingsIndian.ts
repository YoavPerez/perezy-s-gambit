import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const kingsIndian: Opening = {
  id: 'kings-indian',
  name: 'King’s Indian Defence',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'E60–E99',
  moves: '1. d4 Nf6 2. c4 g6',
  difficulty: 3,
  summary:
    'A fighting hypermodern defence. Black allows White a big centre, then strikes with ...e5 and launches a kingside pawn storm with ...f5–f4–g5.',
  ideas: [
    'Fianchetto, castle, then ...d6 and ...e5',
    'If White closes with d5, attack the kingside: ...Ne8/Nd7, ...f5, ...f4, ...g5',
    'White attacks the queenside with c5 — it’s a race',
    'The g7-bishop is the soul of the position',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'kid-b1',
          title: 'Classical: Mar del Plata',
          intro: 'The main battle: White closes the centre with d5, Black storms the kingside.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 {Challenge the centre.} 7. O-O Nc6 8. d5 Ne7 {Heading to the kingside.}
          9. Ne1 Nd7 {Prepare ...f5.} 10. Nd3 f5 11. Bd2 Nf6 12. f3 f4 {The kingside storm begins: ...g5–g4 next.}`,
          summary: 'Mar del Plata: ...Ne7, ...Nd7, ...f5, ...f4, ...g5. Go for the king!',
        },
        {
          id: 'kid-b2',
          title: 'Against the Fianchetto',
          intro: 'White plays g3. Black plays ...Nbd7, ...e5 and ...c6.',
          line: `1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 d6 6. O-O Nbd7 7. Nc3 e5 8. e4 c6 9. h3 Qb6`,
          summary: 'Versus the fianchetto: ...Nbd7, ...e5, ...c6 and ...Qb6.',
        },
        {
          id: 'kid-b3',
          title: 'Exchange Variation (7.dxe5)',
          intro: 'White trades queens early. Play actively and don’t fear the endgame.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. dxe5 dxe5 8. Qxd8 Rxd8 9. Bg5 Re8 10. Nd5 Nxd5 11. cxd5 c6 12. Bc4 cxd5 13. Bxd5 Nd7 {Equal.}`,
          summary: 'In the Exchange KID, ...Re8, ...Nxd5 and ...c6 neutralise White’s activity.',
        },
        {
          id: 'kid-b4',
          title: 'Gligorić: 7.Be3',
          intro: 'White delays d5. Hit the bishop with ...Ng4.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. Be3 Ng4 {Chase the bishop.} 8. Bg5 f6 9. Bh4 Nc6 10. d5 Ne7 11. Nd2`,
          summary: 'Against the Gligorić, ...Ng4 and ...f6 gain time on the bishop.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4', 'Play the King’s Indian.', 'g6', '2...g6.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2', 'Strike in the centre.', 'e5', '6...e5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5', 'Retreat the knight towards the kingside.', 'Ne7', '8...Ne7.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Nd3', 'Begin the kingside storm.', 'f5', '10...f5.'),
        ch('plan', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7', 'Black’s main plan?', ['Kingside storm with ...f5–f4–g5', 'Queenside attack with ...b5', 'Trade queens', 'Play ...c6 and ...cxd5 only'], 0, 'Attack where your pawns point.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'kid-i1',
          title: 'Sämisch Variation',
          intro: 'White plays f3 to support e4. Black plays ...e5 or ...c6 and ...a6.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Be3 e5 7. Nge2 c6 8. Qd2 Nbd7 9. O-O-O a6`,
          summary: 'Sämisch: ...e5, ...c6, ...Nbd7, ...a6 and ...b5 against long castling.',
        },
        {
          id: 'kid-i2',
          title: 'Four Pawns Attack',
          intro: 'White builds a huge centre. Black undermines it with ...c5 and ...e6.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f4 O-O 6. Nf3 c5 7. d5 e6 8. Be2 exd5 9. cxd5 Bg4 10. O-O Nbd7 11. h3 Bxf3 12. Bxf3 Re8`,
          summary: 'Undermine the big centre with ...c5 and ...e6. Then pressure e4.',
        },
        {
          id: 'kid-i3',
          title: 'Makogonov (5.h3)',
          intro: 'White prepares Be3 and g4. Hit the centre with ...e5 and use the c5-square.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. h3 O-O 6. Be3 e5 7. d5 Na6 {Heading for c5.} 8. g4 Nc5 9. f3 a5`,
          summary: 'Versus the Makogonov: ...e5, ...Na6–c5 and ...a5 secure the queenside.',
        },
        {
          id: 'kid-i4',
          title: 'Fianchetto: Panno (6...Nc6)',
          intro: 'Black plays ...Nc6, ...a6 and ...Rb8 for queenside play.',
          line: `1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 d6 6. O-O Nc6 7. Nc3 a6 8. d5 Na5 9. Nd2 c5 10. Qc2 Rb8 11. b3 b5`,
          summary: 'Panno: ...Nc6, ...a6, ...Rb8 and ...b5 — fast queenside counterplay.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Be3', 'Strike in the centre.', ['e5', 'c5', 'Nc6'], '6...e5 (6...c5 and 6...Nc6 are also played).'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f4 O-O 6. Nf3', 'Undermine the centre.', 'c5', '6...c5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f4 O-O 6. Nf3 c5 7. d5', 'Continue undermining.', 'e6', '7...e6.'),
        ch('name', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f4', 'Name this line.', ['Four Pawns Attack', 'Sämisch', 'Averbakh', 'Classical'], 0, 'c4, d4, e4, f4 — four pawns.'),
        ch('plan', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Be3 e5 7. Nge2 c6 8. Qd2 Nbd7 9. O-O-O a6', 'Black’s plan?', ['...b5 queenside attack', '...h5', '...Kh8', '...exd4 at once'], 0, 'Attack the castled king.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'kid-a1',
          title: 'Bayonet Attack (9.b4)',
          intro: 'White attacks the queenside immediately. Black plays ...Nh5 and ...f5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4 {The Bayonet.} Nh5 10. Re1 f5 11. Ng5 Nf6 12. Bf3`,
          summary: 'Versus the Bayonet: ...Nh5 and ...f5.',
        },
        {
          id: 'kid-a2',
          title: 'Petrosian System (7.d5)',
          intro: 'White closes the centre early and pins with Bg5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. d5 a5 8. Bg5 h6 9. Bh4 Na6 10. Nd2 Qe8 11. O-O Nh7`,
          summary: 'Petrosian: ...a5, ...h6, ...Na6, ...Qe8 and ...Nh7 breaking the pin and preparing ...f5.',
        },
        {
          id: 'kid-a3',
          title: 'Sämisch: Panno (6...Nc6)',
          intro: 'Against the Sämisch, the Panno prepares ...b5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Be3 Nc6 7. Nge2 a6 8. Qd2 Rb8 9. h4 h5 {Stop h5 first.}`,
          summary: 'Sämisch Panno: ...Nc6, ...a6, ...Rb8 and ...b5; meet h4 with ...h5.',
        },
        {
          id: 'kid-a4',
          title: 'Classical with 6...c5',
          intro: 'A Benoni-style alternative to ...e5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 c5 7. d5 e6 8. O-O exd5 9. cxd5 Re8 10. Nd2 Na6 11. f3 Nc7`,
          summary: '...c5 + ...e6 gives a Modern Benoni with ...Na6–c7 and ...b5.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4', 'Main line.', 'Nh5', '9...Nh5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. d5', 'Slow down White’s queenside play.', 'a5', '7...a5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. d5 a5 8. Bg5', 'Ask the bishop.', 'h6', '8...h6.'),
        ch('idea', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4 Nh5', 'Why ...Nh5?', ['Prepare ...f5', 'Win a pawn', 'Trap a piece', 'Stop b5'], 0, 'Clear the f-pawn.'),
        ch('name', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4', 'Name this line.', ['Bayonet Attack', 'Petrosian System', 'Sämisch', 'Gligorić'], 0, '9.b4.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'kid-p1',
          title: 'Mar del Plata deep',
          intro: 'The race: White plays c5, Black storms with ...g5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Nd3 f5 11. Bd2 Nf6 12. f3 f4
          13. c5 g5 14. Rc1 Ng6 15. cxd6 cxd6 16. Nb5 Rf7 17. Qc2 Ne8 18. a4 h5`,
          summary: 'A race: White on the c-file, Black with ...g5–g4.',
        },
        {
          id: 'kid-p2',
          title: 'Averbakh Variation',
          intro: 'White pins with Bg5. Black hits the centre with ...c5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Bg5 c5 7. d5 e6 8. Qd2 exd5 9. exd5 Re8 10. Nf3 Bg4`,
          summary: 'Averbakh: ...c5, ...e6, ...exd5, ...Re8 and ...Bg4.',
        },
        {
          id: 'kid-p3',
          title: 'Bayonet deep: 14.Ne6',
          intro: 'Continue the Bayonet main line.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. b4 Nh5 10. Re1 f5 11. Ng5 Nf6 12. Bf3 c6 13. Be3 h6 14. Ne6 Bxe6 15. dxe6`,
          summary: 'In the Bayonet, Ne6 is met by ...Bxe6; the e6-pawn becomes a target.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Nd3 f5 11. Bd2 Nf6 12. f3 f4 13. c5', 'Continue the storm.', 'g5', '13...g5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Bg5', 'Strike the centre.', 'c5', '6...c5.'),
        ch('plan', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Nd3 f5 11. Bd2 Nf6 12. f3 f4 13. c5 g5', 'What is White aiming for?', ['c-file pressure and Nb5/c7', 'A kingside attack', 'Trading queens', 'Opening the f-file'], 0, 'White attacks on the queenside.'),
        ch('evaluate', '1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. O-O Nc6 8. d5 Ne7 9. Ne1 Nd7 10. Nd3 f5 11. Bd2 Nf6 12. f3 f4', 'Evaluate.', ['Double-edged race', 'White winning', 'Black winning', 'Dead equal'], 0, 'Opposite-wing attacks.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Bg5 c5 7. d5 e6 8. Qd2', 'Open the e-file.', 'exd5', '8...exd5.'),
      ],
    },
  ],
};

export default kingsIndian;
