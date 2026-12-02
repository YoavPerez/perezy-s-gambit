import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const openGames: Opening = {
  id: 'open-games',
  name: '1...e5: Classical Defence',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'C20–C99',
  moves: '1. e4 e5',
  difficulty: 2,
  summary:
    'The classical answer to 1.e4. Black mirrors White in the centre and gets a sound, principled game. Learn how to meet the Italian, Scotch, Ruy Lopez and the gambits.',
  ideas: [
    'Keep a pawn on e5 and develop knights before bishops',
    'Know the main replies: Italian, Ruy Lopez, Scotch, King’s Gambit, Vienna',
    'Berlin and Marshall are elite-level weapons against the Ruy',
    'Petrov (2...Nf6) is a solid alternative',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'og-b1',
          title: 'Meeting the Italian',
          intro: 'Against 3.Bc4, develop the bishop to c5 and play a solid Giuoco Piano setup.',
          line: `1. e4 e5 {Claim the centre equally.} 2. Nf3 Nc6 {Defend e5 with development.} 3. Bc4 Bc5 {Active: eye f2.} 4. c3 Nf6 5. d3 d6 6. O-O a6 {A retreat square for the bishop.}
          7. a4 O-O 8. Re1 Ba7 {Safe from d4 or b4 hits.}`,
          summary: 'Versus the Italian: ...Bc5, ...Nf6, ...d6, ...a6, ...Ba7, ...O-O.',
        },
        {
          id: 'og-b2',
          title: 'Meeting the Scotch',
          intro: 'White opens the centre with 3.d4. Take, then hit the knight and e4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 {The Scotch.} exd4 4. Nxd4 Nf6 {Attack e4.} 5. Nxc6 bxc6 {Recapture towards the centre.} 6. e5 Qe7 {Pin the pawn.} 7. Qe2 Nd5 8. c4 Ba6 {Pin the c-pawn.}`,
          summary: 'Versus the Scotch: ...exd4, ...Nf6, ...bxc6, ...Qe7, ...Nd5, ...Ba6.',
        },
        {
          id: 'og-b3',
          title: 'Four Knights (4.Bb5)',
          intro: 'Symmetrical and solid: mirror White’s moves and break the symmetry when safe.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bb5 Bb4 5. O-O O-O 6. d3 d6 7. Bg5 Bxc3 8. bxc3 Qe7 {Unpin with ...Nd8–e6 next.}`,
          summary: 'Four Knights: copy safely, then unpin with ...Qe7 and ...Nd8.',
        },
        {
          id: 'og-b4',
          title: 'vs the Ponziani (3.c3)',
          intro: 'White prepares d4. Counter-attack e4 with ...Nf6.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 Nf6 4. d4 Nxe4 5. d5 Ne7 6. Nxe5 Ng6 7. Nxg6 hxg6 {The h-file opens for Black.} 8. Qe2 Qe7`,
          summary: 'Against the Ponziani, ...Nf6 and ...Nxe4 give easy equality.',
        },
      ],
      quiz: [
        mv('1. e4', 'Play the classical reply.', 'e5', '1...e5.'),
        mv('1. e4 e5 2. Nf3', 'Defend e5.', ['Nc6', 'd6', 'Nf6'], '2...Nc6 is the main move; 2...Nf6 (Petrov) also works.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4', 'Develop the bishop actively.', ['Bc5', 'Nf6'], '3...Bc5 or 3...Nf6 (Two Knights).'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4', 'Take the pawn.', 'exd4', '3...exd4.'),
        ch('mistake', '1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4 4. Qe2 Nf6', 'What’s wrong with copying moves in the Petrov?', ['5.Nc6+ discovers check and wins the queen', 'Nothing', '5.Qb5+ wins the knight', '5.d4 traps the knight'], 0, 'After 3...Nxe4? 4.Qe2 Nf6?? 5.Nc6+ wins the queen.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'og-i1',
          title: 'The Berlin Defence',
          intro: 'Against the Ruy Lopez, the Berlin is a fortress. Black often reaches a slightly worse but very solid endgame.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 {The Berlin.} 4. O-O Nxe4 {Take the pawn.} 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8 {The famous Berlin endgame.} 9. Nc3 Ke8 10. h3 h5`,
          summary: 'Berlin endgame: two bishops, a king that walks to e8 or c8, and a fortress.',
        },
        {
          id: 'og-i2',
          title: 'Against the King’s Gambit',
          intro: 'Take the pawn and counter-attack in the centre with ...d5.',
          line: `1. e4 e5 2. f4 {The King’s Gambit.} exf4 {Accept.} 3. Nf3 d5 {Strike back in the centre.} 4. exd5 Nf6 5. Bb5+ c6 6. dxc6 Nxc6 7. d4 Bd6 8. O-O O-O`,
          summary: 'Accept, then ...d5 and ...Nf6 — fast development beats the gambit.',
        },
        {
          id: 'og-i3',
          title: 'vs the Centre Game (2.d4 exd4 3.Qxd4)',
          intro: 'White’s queen comes out early. Gain time and castle fast.',
          line: `1. e4 e5 2. d4 exd4 3. Qxd4 Nc6 {With tempo.} 4. Qe3 Nf6 5. Nc3 Bb4 6. Bd2 O-O 7. O-O-O Re8 {Pressure on e4.}`,
          summary: 'Against the Centre Game: ...Nc6, ...Nf6, ...Bb4, ...O-O and ...Re8.',
        },
        {
          id: 'og-i4',
          title: 'vs the Bishop’s Opening (2.Bc4)',
          intro: 'Hit e4 with ...Nf6 and play ...c6 and ...d5.',
          line: `1. e4 e5 2. Bc4 Nf6 3. d3 c6 4. Nf3 d5 5. Bb3 Bd6 6. Nc3 dxe4 7. Ng5 O-O 8. Ngxe4 Nxe4 9. Nxe4 Bf5 {Easy development.}`,
          summary: 'Versus 2.Bc4, ...Nf6, ...c6 and ...d5 grab the centre.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5', 'Play the Berlin.', 'Nf6', '3...Nf6.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O', 'Take the pawn.', 'Nxe4', '4...Nxe4.'),
        mv('1. e4 e5 2. f4', 'Accept the gambit.', 'exf4', '2...exf4.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3', 'Strike in the centre.', 'd5', '3...d5.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8', 'What compensates Black for the lost castling rights?', ['The bishop pair and a solid structure', 'An extra pawn', 'Mating threats', 'A passed pawn'], 0, 'Two bishops and no weaknesses.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'og-a1',
          title: 'Two Knights: 5...Na5',
          intro: 'Don’t fall into the Fried Liver — play 5...Na5 and give a pawn for activity.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 {Hit the bishop.} 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4 10. Ne5 Bd6`,
          summary: 'Gambit play: active pieces, ...e4 and ...Bd6.',
        },
        {
          id: 'og-a2',
          title: 'Against the Vienna',
          intro: 'Against 2.Nc3 and 3.f4, strike with ...d5.',
          line: `1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Nf3 Be7 6. d4 O-O 7. Bd3 f5 8. exf6 Bxf6`,
          summary: 'Vienna Gambit: ...d5!, ...Nxe4, ...Be7, ...O-O and ...f5.',
        },
        {
          id: 'og-a3',
          title: 'vs the Danish Gambit',
          intro: 'Decline with ...d5 and develop quickly.',
          line: `1. e4 e5 2. d4 exd4 3. c3 d5 {Return the pawn.} 4. exd5 Qxd5 5. cxd4 Nc6 6. Nf3 Bg4 7. Be2 Bb4+ 8. Nc3 Bxf3 9. Bxf3 Qc4 {Pressure on d4.}`,
          summary: 'Against the Danish, 3...d5 and ...Qxd5 lead to an easy game.',
        },
        {
          id: 'og-a4',
          title: 'vs the Scotch Gambit',
          intro: 'Counter-strike with ...Nf6 and ...d5.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Nf6 5. e5 d5 6. Bb5 Ne4 7. Nxd4 Bd7 {Solid and active.}`,
          summary: 'Versus the Scotch Gambit, ...d5 and ...Ne4 give good piece play.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5', 'Avoid the Fried Liver.', 'Na5', '5...Na5.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. f4', 'Strike in the centre.', 'd5', '3...d5.'),
        ch('mistake', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5', 'Why is 5...Nxd5 risky?', ['6.Nxf7 (Fried Liver)', 'It loses the queen', 'It allows mate in one', 'It is the best move'], 0, 'The Fried Liver sacrifice.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6', 'What does Black get for the pawn?', ['Development and space', 'Nothing', 'A piece', 'A won endgame'], 0, 'Activity.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3', 'Gain space.', 'e4', '9...e4.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'og-p1',
          title: 'The Marshall Attack',
          intro: 'Black sacrifices a pawn for a long-lasting kingside attack against the Ruy Lopez.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5 {The Marshall!}
          9. exd5 Nxd5 10. Nxe5 Nxe5 11. Rxe5 c6 12. d4 Bd6 13. Re1 Qh4 14. g3 Qh3 15. Be3 Bg4 16. Qd3 Rae8 17. Nd2`,
          summary: 'Marshall: ...d5, ...Nxe5, ...Bd6, ...Qh4–h3 and ...Bg4. Black’s pieces swarm the king.',
        },
        {
          id: 'og-p2',
          title: 'The Petrov Defence',
          intro: 'A super-solid alternative: 2...Nf6 counter-attacks e4.',
          line: `1. e4 e5 2. Nf3 Nf6 {The Petrov.} 3. Nxe5 d6 {First kick the knight! Not 3...Nxe4? 4.Qe2.} 4. Nf3 Nxe4 5. d4 d5 6. Bd3 Nc6 7. O-O Be7 8. c4 Nb4 9. Be2 O-O 10. Nc3 Bf5 11. a3 Nxc3 12. bxc3 Nc6`,
          summary: 'Petrov: ...d6 before ...Nxe4. Then a symmetrical, solid position.',
        },
        {
          id: 'og-p3',
          title: 'vs the Ruy Exchange: ...Bg4',
          intro: 'Use the bishop pair and pin the f3-knight.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. O-O Bg4 6. h3 h5 {The bishop is taboo: hxg4 hxg4 opens the h-file.} 7. d3 Qf6 8. Nbd2 Ne7 9. Re1 Ng6`,
          summary: 'In the Exchange Ruy, ...Bg4 and ...h5 create real attacking chances.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3', 'Play the Marshall.', 'd5', '8...d5.'),
        mv('1. e4 e5 2. Nf3 Nf6 3. Nxe5', 'Kick the knight first.', 'd6', '3...d6.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5 9. exd5 Nxd5 10. Nxe5 Nxe5 11. Rxe5 c6 12. d4 Bd6 13. Re1', 'Bring the queen into the attack.', 'Qh4', '13...Qh4.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5', 'What is the Marshall about?', ['A pawn for a long-term kingside attack', 'Winning a piece', 'Trading queens', 'Castling long'], 0, 'Initiative for a pawn.'),
        ch('name', '1. e4 e5 2. Nf3 Nf6', 'Name this defence.', ['Petrov (Russian) Defence', 'Philidor Defence', 'Two Knights', 'Latvian Gambit'], 0, '2...Nf6 is the Petrov.'),
      ],
    },
  ],
};

export default openGames;
