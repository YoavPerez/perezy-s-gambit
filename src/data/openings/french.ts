import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const french: Opening = {
  id: 'french',
  name: 'French Defence',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'C00–C19',
  moves: '1. e4 e6',
  difficulty: 2,
  summary:
    'A solid, strategic defence. Black prepares ...d5 and fights the white centre with ...c5 and ...f6. Ideal for players who like counter-attacking against pawn chains.',
  ideas: [
    'After ...d5, attack the base of White’s pawn chain with ...c5',
    'The c8-bishop is the "problem piece" — trade it or activate it',
    'Pressure on d4 with ...Nc6, ...Qb6 and ...Nf5/...Nge7',
    'The ...f6 break challenges e5 directly',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'fr-b1',
          title: 'Advance Variation: hit the chain',
          intro: 'White pushes e5 and grabs space. Black immediately attacks the chain’s base with ...c5.',
          line: `1. e4 e6 {Prepares ...d5.} 2. d4 d5 {Challenge e4.} 3. e5 {The Advance: a pawn chain d4–e5.} c5 {Attack the base of the chain! [[c5d4]]}
          4. c3 Nc6 5. Nf3 Qb6 {Pressure on d4 and b2.} 6. Be2 cxd4 7. cxd4 Nh6 {Heading to f5 to attack d4 again.}
          8. Nc3 Nf5 {d4 is attacked by knight, knight and queen.} 9. Na4 Qa5+ 10. Bd2 Bb4 11. Bc3`,
          summary: 'Versus the Advance: ...c5, ...Nc6, ...Qb6 and ...Nh6–f5 — pile up on d4.',
        },
        {
          id: 'fr-b2',
          title: 'Exchange Variation',
          intro: 'After 3.exd5 exd5 the position is symmetrical. Develop naturally and your c8-bishop is free.',
          line: `1. e4 e6 2. d4 d5 3. exd5 exd5 {Symmetry; the c8-bishop is free!} 4. Nf3 Nf6 5. Bd3 Bd6 6. O-O O-O 7. Bg5 Bg4 8. Nbd2 Nbd7 9. c3 c6 {Fully equal.}`,
          summary: 'Exchange French: copy-cat development is fine. Activity decides the game.',
        },
        {
          id: 'fr-b3',
          title: 'vs the King’s Indian Attack (2.d3)',
          intro: 'White avoids theory. Play ...d5, ...c5, ...Nc6 and expand on the queenside.',
          line: `1. e4 e6 2. d3 d5 3. Nd2 Nf6 4. Ngf3 c5 5. g3 Nc6 6. Bg2 Be7 7. O-O O-O 8. Re1 b5 {Queenside play while White attacks on the kingside.}`,
          summary: 'Versus the KIA: ...c5, ...Nc6, ...Be7, ...O-O and ...b5.',
        },
        {
          id: 'fr-b4',
          title: 'vs the Chigorin (2.Qe2)',
          intro: 'White prevents ...d5 tricks. Play ...c5, ...Nc6 and fianchetto.',
          line: `1. e4 e6 2. Qe2 c5 3. g3 Nc6 4. Bg2 g6 5. Nf3 Bg7 6. O-O Nge7 7. c3 d5 {Now the central break.}`,
          summary: 'Versus 2.Qe2, a fianchetto setup with ...c5 and ...d5 is comfortable.',
        },
      ],
      quiz: [
        mv('1. e4', 'Play the French Defence.', 'e6', '1...e6 prepares ...d5.'),
        mv('1. e4 e6 2. d4', 'Challenge the centre.', 'd5', '2...d5.'),
        mv('1. e4 e6 2. d4 d5 3. e5', 'Attack the base of the pawn chain.', 'c5', '3...c5!'),
        mv('1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3', 'Add pressure on d4 and b2.', 'Qb6', '5...Qb6.'),
        ch('idea', '1. e4 e6 2. d4 d5', 'What is the "problem piece" in the French?', ['The c8-bishop, blocked by e6', 'The g8-knight', 'The a8-rook', 'The queen'], 0, 'Black’s light-squared bishop is hemmed in by e6.'),
        ch('mistake', '1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4 Nxd4 8. Nxd4 Qxd4', 'What did Black miss?', ['9.Bb5+ discovers an attack on the queen', 'Nothing — Black won a pawn', '9.Qa4+ wins the knight', '9.e6 mates'], 0, 'After 9.Bb5+, the d1-queen hits d4: Black loses the queen.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'fr-i1',
          title: 'The Winawer (3...Bb4)',
          intro: 'The most combative French: pin the c3-knight and fight for e4. Sharp lines with the Poisoned Pawn.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 Bb4 {The Winawer: pin and pressure e4.} 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 {White has the bishop pair; Black has the better structure.}
          7. Qg4 {Attacks g7.} Qc7 {Counter-attack: Black lets g7 go for central pressure.} 8. Qxg7 Rg8 9. Qxh7 cxd4 10. Ne2 Nbc6 11. f4 Bd7 12. Qd3 dxc3 13. Nxc3`,
          summary: 'Poisoned Pawn: Black gives kingside pawns for activity, an open g-file and pressure on the centre.',
        },
        {
          id: 'fr-i2',
          title: 'Tarrasch Variation (3.Nd2)',
          intro: '3.Nd2 avoids the Winawer pin. The 3...c5 reply leads to open positions.',
          line: `1. e4 e6 2. d4 d5 3. Nd2 c5 4. exd5 Qxd5 {Centralise the queen; the d2-knight can’t hit it from c3.} 5. Ngf3 cxd4 6. Bc4 Qd6 7. O-O Nf6
          8. Nb3 Nc6 9. Nbxd4 Nxd4 10. Nxd4 a6 {Black has a solid position and the queenside majority.}`,
          summary: 'Against 3.Nd2, 3...c5 with ...Qxd5 gives Black free play.',
        },
        {
          id: 'fr-i3',
          title: 'Rubinstein (3...dxe4)',
          intro: 'A solid option: give up the centre and develop smoothly.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Nf3 Ngf6 6. Nxf6+ Nxf6 7. Bd3 c5 {The freeing break.} 8. dxc5 Bxc5 9. O-O O-O 10. Bg5 Be7`,
          summary: 'Rubinstein: ...dxe4, ...Nd7–f6 and ...c5. Solid and simple.',
        },
        {
          id: 'fr-i4',
          title: 'MacCutcheon (4.Bg5 Bb4)',
          intro: 'A sharp counter-attack: pin the c3-knight instead of defending f6.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Bb4 {The MacCutcheon.} 5. e5 h6 6. Bd2 Bxc3 7. bxc3 Ne4 8. Qg4 g6 9. Bd3 Nxd2 10. Kxd2 c5 {Counterplay against c3 and d4.}`,
          summary: 'MacCutcheon: ...Bb4, ...h6, ...Ne4 and ...c5 — dynamic and double-edged.',
        },
      ],
      quiz: [
        mv('1. e4 e6 2. d4 d5 3. Nc3', 'Play the Winawer.', 'Bb4', '3...Bb4.'),
        mv('1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5', 'Attack the chain.', 'c5', '4...c5.'),
        mv('1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4', 'Counter-attack in the Poisoned Pawn.', ['Qc7', 'O-O'], '7...Qc7 or 7...O-O — both main lines.'),
        mv('1. e4 e6 2. d4 d5 3. Nd2', 'Play the open Tarrasch line.', ['c5', 'Nf6'], '3...c5 (or 3...Nf6).'),
        ch('evaluate', '1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3', 'What are the imbalances?', ['White has two bishops, Black the better structure', 'White is a piece up', 'Black has two bishops', 'Equal and symmetrical'], 0, 'Doubled c-pawns vs bishop pair.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'fr-a1',
          title: 'Classical Steinitz (4.e5 Nfd7)',
          intro: 'After 3...Nf6 4.e5, Black hits d4 and prepares ...f6.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Nf3 Nc6 7. Be3 cxd4 8. Nxd4 Bc5 9. Qd2 O-O 10. O-O-O a6 {Black prepares ...b5 on the queenside.}`,
          summary: 'Steinitz: ...c5, ...Nc6, ...cxd4 and ...Bc5; Black attacks the queenside.',
        },
        {
          id: 'fr-a2',
          title: 'Burn Variation (4.Bg5 dxe4)',
          intro: 'Black surrenders the centre for a solid position with the bishop pair.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 dxe4 5. Nxe4 Be7 6. Bxf6 Bxf6 7. Nf3 O-O 8. Qd2 Nd7 9. O-O-O b6 10. Bb5 Bb7`,
          summary: 'Burn: ...dxe4, ...Be7, ...O-O, ...b6 and ...Bb7. Solid with the bishop pair.',
        },
        {
          id: 'fr-a3',
          title: 'Tarrasch: 3...Nf6',
          intro: 'Black attacks e4 immediately. After e5, break with ...c5 and ...f6.',
          line: `1. e4 e6 2. d4 d5 3. Nd2 Nf6 4. e5 Nfd7 5. Bd3 c5 6. c3 Nc6 7. Ne2 cxd4 8. cxd4 f6 {Hit the head of the chain.} 9. exf6 Nxf6 10. Nf3 Bd6 11. O-O O-O`,
          summary: '3...Nf6 Tarrasch: ...c5 and ...f6 open lines; Black gets activity for the isolated e6-pawn.',
        },
        {
          id: 'fr-a4',
          title: 'Advance: 5...Bd7 and ...Ng6',
          intro: 'A modern plan: develop the bishop, then hit e5 with ...Ng6.',
          line: `1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Bd7 6. Be2 Nge7 7. O-O Ng6 {Pressure on e5.} 8. g3 Be7 9. h4 cxd4 10. cxd4 {Now ...f6 or ...Qb6.}`,
          summary: 'Versus the Advance, ...Nge7–g6 pressures e5 and prepares ...f6.',
        },
      ],
      quiz: [
        mv('1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5', 'Retreat the knight.', 'Nfd7', '4...Nfd7.'),
        mv('1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4', 'Attack the chain.', 'c5', '5...c5.'),
        mv('1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5', 'Play the Burn Variation.', 'dxe4', '4...dxe4.'),
        ch('plan', '1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Nf3 Nc6 7. Be3 cxd4 8. Nxd4 Bc5 9. Qd2 O-O 10. O-O-O a6', 'Black’s next plan is…', ['...b5–b4 queenside attack', '...h5–h4', '...Kh8 and ...g5', 'Trade queens'], 0, 'Attack on the side where White castled.'),
        ch('idea', '1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 dxe4 5. Nxe4 Be7 6. Bxf6 Bxf6', 'What does Black get in the Burn?', ['The bishop pair and a solid position', 'An extra pawn', 'A strong centre', 'A kingside attack'], 0, 'Two bishops and no weaknesses.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'fr-p1',
          title: 'Winawer: positional 7.Nf3',
          intro: 'Instead of Qg4, White develops quietly. Black plays ...Qa5 and ...Bd7 to pressure the queenside.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Nf3 Qa5 {Pressure on c3 and a3.} 8. Bd2 Nbc6 9. a4 Bd7 10. Be2 f6 {Hit the head of the chain.}`,
          summary: 'Positional Winawer: ...Qa5, ...Nbc6, ...Bd7, ...f6 or ...c4.',
        },
        {
          id: 'fr-p2',
          title: 'Advance: Milner-Barry Gambit',
          intro: 'White sacrifices d4 for development. Know the trap and the safe way to accept.',
          line: `1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4 Bd7 {Not 7...Nxd4? 8.Nxd4 Qxd4?? 9.Bb5+.}
          8. O-O Nxd4 9. Nxd4 Qxd4 10. Nc3 a6 {Prevents Nb5 and Bb5.} 11. Qe2 Ne7 12. Kh1 Nc6 13. f4 Nb4`,
          summary: 'Prepare ...Nxd4 with ...Bd7 first. Then ...a6 and ...Ne7–c6.',
        },
        {
          id: 'fr-p3',
          title: 'Winawer: 7.Qg4 O-O',
          intro: 'Instead of ...Qc7, castle and defend the kingside with knights.',
          line: `1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4 O-O {Brave!} 8. Bd3 Nbc6 9. Qh5 Ng6 10. Nf3 Qc7 11. Be3 c4`,
          summary: 'In the 7...O-O Winawer, ...Ng6 and ...c4 hold the kingside and gain queenside space.',
        },
      ],
      quiz: [
        mv('1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Nf3', 'Pressure the queenside.', 'Qa5', '7...Qa5.'),
        mv('1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4', 'Prepare to take d4 safely.', 'Bd7', '7...Bd7.'),
        mv('1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4 Bd7 8. O-O Nxd4 9. Nxd4 Qxd4 10. Nc3', 'Prevent Nb5 and Bb5.', 'a6', '10...a6.'),
        ch('mistake', '1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6 5. Nf3 Qb6 6. Bd3 cxd4 7. cxd4 Nxd4 8. Nxd4 Qxd4', 'Why is this bad?', ['9.Bb5+ wins the queen', '9.Qa4+ wins the knight', '9.Nc3 traps the queen', 'It’s perfectly fine'], 0, 'Discovered attack from the d1-queen.'),
        ch('plan', '1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Nf3 Qa5 8. Bd2 Nbc6 9. a4 Bd7 10. Be2', 'What is a typical break for Black?', ['...f6 attacking e5', '...g5', '...b5', '...e5'], 0, '...f6 challenges the head of the chain.'),
      ],
    },
  ],
};

export default french;
