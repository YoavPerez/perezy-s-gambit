import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const queensGambit: Opening = {
  id: 'queens-gambit',
  name: 'Queen’s Gambit',
  side: 'white',
  group: '1.d4 openings',
  eco: 'D06–D69',
  moves: '1. d4 d5 2. c4',
  difficulty: 2,
  summary:
    'White offers the c-pawn to deflect Black’s d5-pawn from the centre. A rock-solid choice from club level to world championships.',
  ideas: [
    'c4 challenges the d5-pawn — the "gambit" is not a real sacrifice',
    'Pressure the d5 square with Nc3, Bg5 and cxd5',
    'Minority attack: b4–b5 against Black’s queenside pawns',
    'Against the isolated d-pawn: blockade on d4 and trade pieces',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'qg-b1',
          title: 'Queen’s Gambit Declined: main ideas',
          intro: 'The classical reply 2...e6 keeps the d5-pawn. White develops harmoniously and pins the f6-knight.',
          line: `1. d4 {Claim the centre with the queen’s pawn.} d5 2. c4 {The Queen’s Gambit: attack d5 from the side. [[c4d5]]} e6 {Declined: Black supports d5 but locks in the c8-bishop.}
          3. Nc3 {Another attacker on d5.} Nf6 4. Bg5 {Pin the knight — it defends d5. [[g5d8]]} Be7 {Breaks the pin.}
          5. e3 O-O 6. Nf3 Nbd7 7. Rc1 {The rook goes to the soon-to-open c-file.} c6 8. Bd3 dxc4 {Black waits until White’s bishop moved to take on c4, gaining a tempo.}
          9. Bxc4 Nd5 {Capablanca’s freeing manoeuvre: trading pieces to relieve the cramped position.}`,
          summary: 'In the QGD White develops naturally: Nc3, Bg5, e3, Nf3, Rc1, Bd3. Black’s problem is the c8-bishop.',
        },
        {
          id: 'qg-b2',
          title: 'Queen’s Gambit Accepted',
          intro: 'If Black takes on c4, don’t panic — the pawn can’t be kept. Develop and win it back.',
          line: `1. d4 d5 2. c4 dxc4 {Accepted. Black gives up the centre for now.} 3. Nf3 {Stop ...e5 first.} Nf6 4. e3 {Opens the bishop, which will capture on c4.} e6
          5. Bxc4 {Pawn regained, with a nice centre.} c5 6. O-O a6 7. a4 {Stop ...b5 gaining space with tempo.} Nc6 8. Qe2 cxd4
          9. Rd1 {The rook gets on the d-file before recapturing.} Be7 10. exd4 O-O 11. Nc3 {White has an isolated d-pawn but active pieces.}`,
          summary: 'Trying to keep the c4 pawn with ...b5 usually fails to a4. White gets the pawn back with e3 + Bxc4.',
        },
        {
          id: 'qg-b3',
          title: 'Why Black can’t keep the c4-pawn',
          intro: 'Black tries to hold the gambit pawn with ...b5. Punish it!',
          line: `1. d4 d5 2. c4 dxc4 3. e3 {Opens the f1-bishop to take back c4.} b5? {Greedy.} 4. a4 {Undermine the defender.} c6 5. axb5 cxb5
          6. Qf3 {The a8-rook is hanging! [[f3a8]]}`,
          summary: 'In the QGA, Black cannot keep the pawn with ...b5: a4 and Qf3 win material.',
        },
        {
          id: 'qg-b4',
          title: 'QGA: Central Variation (3.e4)',
          intro: 'Take the centre at once after 2...dxc4. Black usually hits back with ...e5.',
          line: `1. d4 d5 2. c4 dxc4 3. e4 {Grab the whole centre.} e5 {The principled reply.} 4. Nf3 exd4 5. Bxc4 Nc6 6. O-O Be6 7. Bxe6 fxe6 8. Qb3 {Hitting e6 and b7.} Qd7 9. Qxb7 Rb8 10. Qa6 {A pawn up; Black has some activity.}`,
          summary: 'QGA Central: 3.e4 e5 4.Nf3 exd4 5.Bxc4, then Qb3 attacks the weak e6/b7 pawns.',
        },
        {
          id: 'qg-b5',
          title: 'Marshall Defence (2...Nf6)',
          intro: 'Black develops the knight too early. Take on d5 and grab the centre with e4.',
          line: `1. d4 d5 2. c4 Nf6 {Dubious.} 3. cxd5 Nxd5 4. e4 {Kick the knight with a big centre.} Nf6 5. Nc3 e5 6. Nf3 exd4 7. Qxd4 Qxd4 8. Nxd4 {Better development and more space in the endgame.}`,
          summary: 'Against 2...Nf6, cxd5 and e4 give White a free centre.',
        },
      ],
      quiz: [
        mv('1. d4 d5', 'Play the Queen’s Gambit.', 'c4', '2.c4 attacks d5 from the side.'),
        ch('idea', '1. d4 d5 2. c4 e6', 'What is the main drawback of 2...e6 for Black?', ['The c8-bishop is shut in', 'The king can’t castle', 'It loses a pawn', 'It weakens f7'], 0, 'Black’s light-squared bishop is blocked by e6 — the QGD’s eternal problem.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6', 'Pin the defender of d5.', 'Bg5', '4.Bg5 pins the knight to the queen.'),
        mv('1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6', 'Win back the pawn.', 'Bxc4', '5.Bxc4 regains the gambit pawn.'),
        ch('mistake', '1. d4 d5 2. c4 dxc4 3. e3 b5 4. a4 c6 5. axb5 cxb5 6. Qf3', 'Why was trying to hold c4 with ...b5 bad for Black?', ['White hits the a8-rook with Qf3 after the a-file and long diagonal open', 'Black has no pieces developed — but material is fine', 'It is the best way to play', 'It allowed a stalemate'], 0, '6.Qf3 attacks the rook on a8 along the long diagonal — Black loses material.'),
        mv('1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 c5 6. O-O a6', 'Prevent ...b5.', 'a4', '7.a4 stops ...b5 which would gain time on the bishop.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'qg-i1',
          title: 'Exchange Variation & the minority attack',
          intro: 'White clarifies the centre with cxd5 and then attacks Black’s queenside with fewer pawns: the minority attack.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 {The Exchange Variation.} exd5 {Black frees the c8-bishop but the pawn structure is fixed.}
          5. Bg5 c6 6. Qc2 {Controls f5 and h7, stops ...Bf5.} Be7 7. e3 Nbd7 8. Bd3 O-O 9. Nf3 Re8 10. O-O Nf8
          11. Rab1 {The minority attack: b4–b5 to create a weak pawn on c6 or d5. [[b2b4]]} a5 12. a3`,
          summary: 'Minority attack: rook to b1, then b4–b5. After bxc6, Black is left with a weak c-pawn or d-pawn.',
        },
        {
          id: 'qg-i2',
          title: 'Facing the Slav',
          intro: 'Against 2...c6 Black keeps the c8-bishop free. White wins back c4 and plays for e4.',
          line: `1. d4 d5 2. c4 c6 {The Slav: supports d5 without blocking the bishop.} 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 {Prevent ...b5 holding the pawn.} Bf5
          6. e3 e6 7. Bxc4 Bb4 8. O-O O-O 9. Qe2 Nbd7 10. e4 {The central break.} Bg6 11. Bd3 {White has a big centre and space.}`,
          summary: 'In the main Slav, a4 stops ...b5, Bxc4 regains the pawn, and e4 (with Qe2) is White’s central break.',
        },
        {
          id: 'qg-i3',
          title: 'Chigorin Defence (2...Nc6)',
          intro: 'Black blocks the c-pawn and plays for piece activity. Keep the bishop pair and centre.',
          line: `1. d4 d5 2. c4 Nc6 {The Chigorin.} 3. Nf3 Bg4 4. cxd5 Bxf3 5. gxf3 Qxd5 6. e3 e5 7. Nc3 Bb4 8. Bd2 Bxc3 9. bxc3 {The bishop pair and a strong centre.}`,
          summary: 'Versus the Chigorin: cxd5, gxf3 and Nc3 — White gets two bishops.',
        },
        {
          id: 'qg-i4',
          title: 'Baltic Defence (2...Bf5)',
          intro: 'Black develops the light bishop first. Play Nc3, Nf3 and Qb3 to hit b7.',
          line: `1. d4 d5 2. c4 Bf5 3. Nc3 e6 4. Nf3 c6 5. Qb3 {b7 is the weakness.} Qb6 6. c5 {Gain space with tempo.} Qxb3 7. axb3 {The a-file opens for our rook.}`,
          summary: 'Baltic: Qb3 targets b7; after the queen trade, c5 and axb3 give a queenside bind.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6', 'Play the Exchange Variation.', 'cxd5', '4.cxd5 fixes the structure.'),
        ch('plan', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 6. Qc2 Be7 7. e3 Nbd7 8. Bd3 O-O 9. Nf3 Re8 10. O-O Nf8', 'What is White’s classic plan?', ['Minority attack with Rab1 and b4–b5', 'Castle queenside and storm with g4', 'Play e4 immediately', 'Trade queens and draw'], 0, 'The minority attack creates queenside weaknesses.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4', 'Stop Black from holding the c4 pawn.', 'a4', '5.a4 prevents ...b5.'),
        mv('1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4 Bf5 6. e3 e6 7. Bxc4 Bb4 8. O-O O-O 9. Qe2 Nbd7', 'Make the central break.', 'e4', '10.e4 gains central space.'),
        ch('idea', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6', 'Why does White play Qc2 in the Exchange QGD?', ['To stop ...Bf5 and control h7', 'To prepare Qa4', 'To defend b2 from ...Qb6', 'To castle queenside instantly'], 0, 'Qc2 stops Black’s bishop from developing actively on f5.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'qg-a1',
          title: 'Albin Countergambit & the Lasker Trap',
          intro: 'The Albin (2...e5) is a dangerous counter-punch. Know the trap and the safe setup.',
          line: `1. d4 d5 2. c4 e5 {The Albin Countergambit.} 3. dxe5 d4 {The d4 pawn cramps White. Beware: 4.e3? Bb4+ 5.Bd2 dxe3! and 6.Bxb4?? exf2+ 7.Ke2 fxg1=N+! is the Lasker Trap.}
          4. Nf3 {Safe development.} Nc6 5. g3 {Fianchetto: the bishop will pressure the long diagonal.} Be6 6. Nbd2 Qd7 7. Bg2 O-O-O {Black goes for opposite-side castling and an attack.}
          8. O-O {White keeps the extra pawn; plans: Qa4, b4–b5 and a queenside attack.}`,
          summary: 'Against the Albin: Nf3, g3, Bg2, Nbd2, O-O. Never play an early e3 — it walks into the Lasker Trap.',
        },
        {
          id: 'qg-a2',
          title: 'Tarrasch Defence: playing against the IQP',
          intro: 'Black accepts an isolated d-pawn for free development. White’s plan: the g3 fianchetto, pressure d5, and blockade.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 c5 {The Tarrasch Defence.} 4. cxd5 exd5 5. Nf3 Nc6 6. g3 {The fianchetto bishop will pressure d5 from g2. [[g2d5]]} Nf6
          7. Bg2 Be7 8. O-O O-O 9. Bg5 {Remove the defender of d5.} cxd4 10. Nxd4 h6 11. Be3 Re8 {Black has an isolated pawn but active pieces.}`,
          summary: 'Against the isolated queen’s pawn: blockade d4, pressure d5 with Bg2 and Bg5, and trade pieces to reach an endgame.',
        },
        {
          id: 'qg-a3',
          title: 'QGA Central: 3...Nf6 4.e5',
          intro: 'If Black hits e4 with ...Nf6, gain more space with e5.',
          line: `1. d4 d5 2. c4 dxc4 3. e4 Nf6 4. e5 Nd5 5. Bxc4 Nb6 6. Bb3 Nc6 7. Ne2 Bf5 8. Nbc3 e6 9. O-O {Space and a kingside attack with d5 or f4 later.}`,
          summary: 'Against 3...Nf6, e5 and Bxc4 give White a strong space advantage.',
        },
        {
          id: 'qg-a4',
          title: 'QGD Queen’s Knight: 3...dxc4 4.e4',
          intro: 'After 2...e6 3.Nc3 dxc4, build a big centre with e4.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 dxc4 4. e4 Bb4 5. Bxc4 Nf6 6. Nf3 Nxe4 7. O-O {A pawn for fast development and attack.}`,
          summary: '3...dxc4 4.e4 gives White a broad centre; gambiting e4 for speed is typical.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 e5 3. dxe5 d4', 'Choose the safe developing move.', 'Nf3', '4.Nf3 — avoid 4.e3? which allows the Lasker Trap.'),
        ch('mistake', '1. d4 d5 2. c4 e5 3. dxe5 d4 4. e3 Bb4+ 5. Bd2 dxe3 6. Bxb4', 'What did White miss?', ['6...exf2+ 7.Ke2 fxg1=N+! underpromotion wins', 'Nothing — White wins a piece', '6...Qh4 mate', '6...Nc6 traps the bishop'], 0, 'The Lasker Trap: the underpromotion to a knight comes with check and wins.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3 Nc6', 'Play the strongest setup against the Tarrasch.', 'g3', '6.g3 and Bg2 pressure the d5-pawn.'),
        ch('plan', '1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3 Nc6 6. g3 Nf6 7. Bg2 Be7 8. O-O O-O', 'What is White’s general plan against the isolated d-pawn?', ['Blockade, pressure d5 and trade pieces', 'Push e4 to exchange it immediately', 'Open the h-file', 'Castle queenside'], 0, 'The IQP gets weaker as pieces come off.'),
        ch('name', '1. d4 d5 2. c4 e5', 'What is this opening?', ['Albin Countergambit', 'Budapest Gambit', 'Englund Gambit', 'Tarrasch Defence'], 0, '2...e5 vs the Queen’s Gambit is the Albin.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'qg-p1',
          title: 'QGD: the 5.Bf4 system',
          intro: 'The modern main line. The bishop goes to f4 instead of g5, and White plays for a small but lasting edge.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 {The modern choice.} O-O 6. e3 c5 {Black’s main break.} 7. dxc5 Bxc5 8. a3 {Prepares b4 and gives the queen room.} Nc6
          9. Qc2 Qa5 {Pinning the c3-knight.} 10. Rd1 Re8 11. Nd2 {Unpins and prepares Nb3 or Be2 — a well-known theoretical position.}`,
          summary: '5.Bf4 lines are a battle over c5 and d5. Learn the pattern dxc5, a3, Qc2, Rd1.',
        },
        {
          id: 'qg-p2',
          title: 'The Ragozin',
          intro: 'Black plays ...Bb4 like a Nimzo-Indian. After cxd5 and Bg5, Black often strikes with ...c5 and ...c4.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 {The Ragozin.} 5. cxd5 exd5 6. Bg5 Nbd7 7. e3 c5 8. Bd3 Qa5 {Pinning the c3-knight.}
          9. Qc2 c4 {Gains queenside space, chasing the bishop.} 10. Bf5 {The bishop stays active.} O-O 11. O-O {Black has queenside space; White aims for e4.}`,
          summary: 'In the Ragozin both sides play for activity. White’s main idea is the e4 break.',
        },
        {
          id: 'qg-p3',
          title: 'Albin: 4.Nf3 Nc6 5.Nbd2',
          intro: 'A solid way against the Albin: blockade with Nbd2 and expand on the queenside.',
          line: `1. d4 d5 2. c4 e5 3. dxe5 d4 4. Nf3 Nc6 5. Nbd2 Be6 6. a3 Qd7 7. b4 {Queenside pawn storm.} O-O-O 8. Bb2 {Hitting the d4-pawn.}`,
          summary: 'Against the Albin, keep the extra e5-pawn and storm the queenside with a3–b4.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7', 'Play the modern bishop move.', ['Bf4', 'Bg5'], '5.Bf4 is the modern main line; 5.Bg5 is classical.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 O-O 6. e3 c5', 'Take on c5.', 'dxc5', '7.dxc5 Bxc5 then a3 and Qc2.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 O-O 6. e3 c5 7. dxc5 Bxc5 8. a3 Nc6 9. Qc2 Qa5', 'Develop the rook to the open file.', ['Rd1', 'O-O-O'], '10.Rd1 (or the sharp 10.O-O-O).'),
        ch('name', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4', 'What is Black’s system called?', ['Ragozin Defence', 'Nimzo-Indian Defence', 'Semi-Slav', 'Vienna Variation'], 0, '...Bb4 after Nf3 in the QGD is the Ragozin.'),
        ch('plan', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 5. cxd5 exd5 6. Bg5 Nbd7 7. e3 c5 8. Bd3 Qa5 9. Qc2 c4 10. Bf5 O-O 11. O-O', 'What is White’s main central break?', ['e3–e4', 'b2–b4', 'g2–g4', 'f2–f4'], 0, 'With the c-pawn on c4, e4 is White’s natural break.'),
      ],
    },
  ],
};

export default queensGambit;
