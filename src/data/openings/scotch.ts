import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const scotch: Opening = {
  id: 'scotch',
  name: 'Scotch Game',
  side: 'white',
  group: '1.e4 openings',
  eco: 'C44–C45',
  moves: '1. e4 e5 2. Nf3 Nc6 3. d4',
  difficulty: 2,
  summary:
    'Kasparov’s weapon: open the centre at once with 3.d4. White gets free piece play and a space edge without the long theory of the Ruy Lopez.',
  ideas: [
    'Strike in the centre immediately with d4 and recapture with the knight',
    'Against ...Bc5, Be3 + c3 or Nxc6 + Qd2 keep the d4-square under control',
    'In the Mieses (…Nf6, Nxc6, e5) the e5-pawn cramps Black’s knight',
    'Black often gets the bishop pair or a broken queenside — play against the weaknesses',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'sco-b1',
          title: 'Classical: 4...Bc5 5.Be3',
          intro: 'Black’s most natural reply hits the d4-knight. Defend it with Be3 and c3 and develop calmly.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 {Challenge the centre right away. [[d4e5]]} exd4 4. Nxd4 {Recapture with the knight — it stands proudly in the centre.} Bc5
          5. Be3 {Defend the knight with a developing move.} Qf6 {Black adds pressure on d4.} 6. c3 {Now d4 is rock solid. ((d4))} Nge7 7. Bc4 O-O 8. O-O Bb6
          9. Nc2 {Unpins from the bishop and keeps the e3-bishop protected.} d6 10. Bxb6 {Damaging Black’s structure: the b-pawns are doubled.} axb6`,
          summary: 'Be3 + c3 holds d4. Trading on b6 leaves Black with doubled b-pawns.',
        },
        {
          id: 'sco-b2',
          title: 'Mieses Variation: 4...Nf6 5.Nxc6',
          intro: 'If Black hits e4 with ...Nf6, trade on c6 and kick the knight with e5.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 {Attacking e4.} 5. Nxc6 {First trade the knights …} bxc6 6. e5 {… then gain space with tempo.} Qe7 {Pin: the e5-pawn is attacked.}
          7. Qe2 {Unpin and defend e5.} Nd5 8. c4 {Kick the knight again.} Ba6 {Pinning the c4-pawn to our queen.} 9. b3 {Defends c4 and prepares Bb2. White has space; Black has the bishop pair.}`,
          summary: 'Mieses plan: Nxc6, e5, Qe2, c4, b3. The e5-pawn is White’s trump.',
        },
        {
          id: 'sco-b3',
          title: 'The Scotch Gambit (4.Bc4)',
          intro: 'Instead of recapturing, develop the bishop and race ahead in development.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 {Gambit style: develop first, regain the pawn later. [[c4f7]]} Nf6 5. e5 {Kick the knight.} d5 {Best: counter-attack the bishop.}
          6. Bb5 Ne4 7. Nxd4 {We have our pawn back.} Bd7 8. Bxc6 bxc6 9. O-O Be7 10. f3 {Drive the knight away from the centre.} Nc5 11. f4 {A kingside pawn majority and plans of f5.}`,
          summary: 'Scotch Gambit: Bc4 and e5 hit f7 and the f6-knight. After ...d5, Bb5 and Nxd4 recover the pawn with an easy game.',
        },
        {
          id: 'sco-b4',
          title: 'Punishing 4...Nxd4',
          intro: 'Trading knights brings White’s queen to a dominant square.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4?! 5. Qxd4 {A centralised queen.} d6 6. Nc3 Nf6 7. Bg5 Be7 8. O-O-O O-O 9. Bc4 {Develop first. (9.Kb1? Nxe4! uses the pin on the d-file.) Next come f4, Rhe1 and a kingside pawn storm.}`,
          summary: 'After ...Nxd4 Qxd4, White develops quickly and can castle long.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6', 'Play the Scotch.', 'd4', '3.d4 opens the centre immediately.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4', 'Recapture the pawn.', 'Nxd4', '4.Nxd4 puts the knight in the centre.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5', 'Defend the knight while developing.', ['Be3', 'Nb3', 'Nxc6'], '5.Be3 is the most natural; Nb3 and Nxc6 are also main lines.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6', 'Gain space with tempo.', 'e5', '6.e5 kicks the knight.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Qf6 6. c3', 'Why 6.c3?', ['To give d4 a solid pawn defender', 'To prepare Qa4', 'To stop ...Nb4 forever', 'To free c3 for the bishop'], 0, 'c3 supports the knight on d4 against ...Qf6 and ...Bxd4 ideas.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7', 'The e5-pawn is pinned. Fix it.', 'Qe2', '7.Qe2 unpins and defends e5.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'sco-i1',
          title: '5.Nxc6 Qf6 6.Qd2',
          intro: 'Another answer to ...Bc5: trade on c6 and defend f2 with the queen.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nxc6 Qf6 {Black threatens mate on f2! ((f2))} 6. Qd2 {Covers f2 and keeps the queen out of trouble.} dxc6 {Opening the c8-bishop.}
          7. Nc3 Be6 8. Na4 {Hunting the bishop pair.} Rd8 9. Bd3 Bd4 10. O-O {Safe king; White hopes to use the better pawn structure (4 vs 3 on the kingside).}`,
          summary: 'After Nxc6 Qf6, Qd2! guards f2. Na4 targets the c5-bishop.',
        },
        {
          id: 'sco-i2',
          title: 'Potter Variation: 5.Nb3',
          intro: 'Retreat the knight with tempo on the bishop and use the a-pawn to harass it.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 {Attack the bishop.} Bb6 6. a4 {Threatening a5 to trap the bishop!} a6 {Escape square on a7.}
          7. Nc3 d6 8. Nd5 {A strong centralised knight.} Ba7 9. Be2 Nf6 10. O-O {Castle first and keep the strong d5-knight; trading it at once with Nxf6+ only helps Black's development.}`,
          summary: 'Nb3 + a4 gains queenside space and pushes Black’s bishop around. Keep the strong knight on d5.',
        },
        {
          id: 'sco-i3',
          title: 'Scotch Four Knights',
          intro: 'With 4...Nf6 5.Nc3 we reach the Scotch Four Knights — a calm, classical structure.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 {Pins and pressures e4.} 6. Nxc6 bxc6 7. Bd3 {Defends e4 and develops.} d5
          8. exd5 cxd5 9. O-O O-O 10. Bg5 {Pin! The d5-pawn loses a defender.} c6 {Solidifies d5.} 11. Qf3 {Pressure on f6 and d5; White plans Ne2–d4.}`,
          summary: 'Scotch Four Knights: Nxc6, Bd3, exd5 and Bg5 — play against Black’s hanging central pawns.',
        },
        {
          id: 'sco-i4',
          title: '4...Bb4+ 5.c3',
          intro: 'Black checks first. c3 gains time and builds the centre.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bb4+ 5. c3 Be7 6. Bc4 Nf6 7. Nxc6 bxc6 8. e5 Nd5 9. O-O`,
          summary: 'After 4...Bb4+ 5.c3, the bishop retreats and White gets a free hand in the centre.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nxc6 Qf6', 'Stop the mate on f2.', 'Qd2', '6.Qd2 covers f2 and keeps material.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nb3 Bb6', 'Threaten to trap the bishop.', 'a4', '6.a4 threatens a5.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Bb4 6. Nxc6 bxc6 7. Bd3 d5 8. exd5 cxd5 9. O-O O-O', 'Pin the f6-knight.', 'Bg5', '10.Bg5 pins and adds pressure on d5.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nxc6 Qf6 6. Qd2 dxc6 7. Nc3 Be6 8. Na4', 'Why 8.Na4?', ['To trade off Black’s dark-squared bishop', 'To defend e4', 'To prepare castling queenside', 'To attack the a7 pawn'], 0, 'Na4 hits c5 and aims to take away the bishop pair.'),
        ch('evaluate', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nxc6 Qf6 6. Qd2 dxc6', 'What does each side have?', ['White: better pawn structure. Black: quicker development', 'White is a piece up', 'Black is a pawn up', 'Black has a weak king'], 0, 'White has a healthy 4-vs-3 kingside majority, Black active pieces.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'sco-a1',
          title: 'Steinitz Variation (4...Qh4)',
          intro: 'Black grabs e4 with the queen. Play actively: Nb5 hits c7 and Black’s king gets stuck in the centre.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 {Attacks e4.} 5. Nb5 {Counter-attack: Nxc7+ is threatened. [[b5c7]]} Bb4+ 6. Bd2 Qxe4+
          7. Be2 Kd8 {Forced to defend c7; Black has lost castling.} 8. O-O Bxd2 9. Nxd2 Qg6 10. Bf3 {Full development for the pawn. Re1 and Nc4/Nf3 follow.}`,
          summary: 'Versus ...Qh4, Nb5! and fast development give White a lasting initiative against Black’s uncastled king.',
        },
        {
          id: 'sco-a2',
          title: 'Mieses: 8...Nb6',
          intro: 'Black can retreat the knight to b6 instead of pinning. White keeps the space and develops harmoniously.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Nb6 9. Nd2 {Heading for f3 and supporting e5.} Qe6
          10. b3 a5 11. Bb2 Bb4 12. a3 {Ask the bishop!} Bxd2+ 13. Qxd2 {Two bishops for White and a space advantage.}`,
          summary: 'Against 8...Nb6, Nd2, b3, Bb2 and a3 win the bishop pair and keep e5 secure.',
        },
        {
          id: 'sco-a3',
          title: '5.Nxc6 Qf6 6.Qf3',
          intro: 'An alternative to Qd2: trade queens or keep pressure.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Nxc6 Qf6 6. Qf3 dxc6 7. Nc3 Ne7 8. Bd2 Ng6 9. Qxf6! {Trade queens: Black's doubled f-pawns and White's better structure give an endgame edge. (9.O-O-O? Qh4! or ...O-O lets Black's pieces get active.)} gxf6 10. f4 {Take e5 away from the knight and use the kingside majority.} h5 11. O-O-O {The king is safe in the endgame; Bd3 and Rhf1 come next.}`,
          summary: 'After 5...Qf6 6.Qf3 dxc6, trading queens with Qxf6 leaves Black with doubled f-pawns and White with the better endgame.',
        },
        {
          id: 'sco-a4',
          title: 'Scotch Gambit: 4...Bc5 5.c3',
          intro: 'Transpose into a Giuoco Piano with a free centre.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Bc4 Bc5 5. c3 Nf6 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 d5 9. exd5 Nxd5 10. Qb3`,
          summary: '4...Bc5 5.c3 transposes to the Giuoco Piano main line.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4', 'Counter-attack!', 'Nb5', '5.Nb5 threatens Nxc7+.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 5. Nb5 Bb4+', 'Block the check while developing.', 'Bd2', '6.Bd2 develops and blocks.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Nb6 9. Nd2 Qe6 10. b3 a5 11. Bb2 Bb4', 'Win the bishop pair.', 'a3', '12.a3 forces ...Bxd2+.'),
        ch('evaluate', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 5. Nb5 Bb4+ 6. Bd2 Qxe4+ 7. Be2 Kd8', 'How do you assess this?', ['White has good compensation: Black’s king is stuck', 'Black is simply winning', 'White is lost — two pawns down', 'Completely equal and dead'], 0, 'Black’s king can’t castle and White is far ahead in development.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Nb6', 'What is White’s typical setup now?', ['Nd2, b3, Bb2 — keep e5 and develop', 'f4–f5 immediately', 'Qe4 and Qxc6', 'Castle queenside and push g4'], 0, 'Support e5, fianchetto the dark bishop and keep the space.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'sco-p1',
          title: 'Mieses main line: 9...g6',
          intro: 'The topical Mieses line. Black fianchettoes to hit e5; White answers with f4 and a timely Ba3.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6 9. b3 g6 {Bishop to g7 to pressure e5.}
          10. f4 {Overprotect e5.} f6 {Black tries to break the pawn.} 11. Ba3 {Hits the queen and controls f8 — Black can’t castle short easily.} Qf7 12. Qd2 {Unpins c4 and connects. White keeps the bind.}`,
          summary: 'Versus ...g6, f4 and Ba3! keep Black’s king in the centre and the queen awkward.',
        },
        {
          id: 'sco-p2',
          title: 'Positional 6.Bd3',
          intro: 'Instead of 6.e5, White can keep pieces and play against Black’s hanging pawns.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. Bd3 {Quietly defends e4.} d5 7. exd5 cxd5 {Black has hanging pawns.} 8. O-O Be7
          9. Nc3 O-O 10. Bg5 {Pressure on d5 via the f6-knight.} c6 11. Qf3 {Eyes d5 and f6; Rae1 and Ne2–d4 come next.}`,
          summary: 'Without e5, White targets d5/c6 with Bg5, Qf3 and an eventual Nd4 blockade.',
        },
        {
          id: 'sco-p3',
          title: 'Mieses: 9...O-O-O',
          intro: 'Black castles long. Fianchetto and play Bb2, Bg2 and f4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6 9. b3 O-O-O 10. g3 Re8 11. Bb2 f6 12. Bg2`,
          summary: 'Against long castling, Bb2/Bg2 aim at Black’s king.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6 9. b3 g6', 'Overprotect e5.', 'f4', '10.f4 cements e5.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6 9. b3 g6 10. f4 f6', 'Hit the queen and control f8.', 'Ba3', '11.Ba3 is the key resource.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. Bd3 d5 7. exd5 cxd5 8. O-O Be7 9. Nc3 O-O', 'Put pressure on d5.', 'Bg5', '10.Bg5 removes a defender of d5.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5 Qe7 7. Qe2 Nd5 8. c4 Ba6', 'Why does Black play 8...Ba6?', ['Pin the c4-pawn against the queen on e2', 'Prepare ...Bb5', 'Defend c6', 'Prepare ...O-O-O only'], 0, 'c4 is pinned, so Black’s knight on d5 is less exposed.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. Bd3 d5 7. exd5 cxd5 8. O-O Be7 9. Nc3 O-O 10. Bg5 c6 11. Qf3', 'What structure is White playing against?', ['Black’s c6–d5 central pawns', 'Black’s doubled f-pawns', 'An isolated e-pawn', 'Black’s weak back rank'], 0, 'White blockades and targets the c6/d5 pawn pair.'),
      ],
    },
  ],
};

export default scotch;
