import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vienna: Opening = {
  id: 'vienna',
  name: 'Vienna Game',
  side: 'white',
  group: '1.e4 openings',
  eco: 'C25–C29',
  moves: '1. e4 e5 2. Nc3',
  difficulty: 2,
  summary:
    'Develop the queen’s knight first and keep the f-pawn free. The Vienna mixes quiet setups with the dangerous Vienna Gambit (f4) and lots of tricks.',
  ideas: [
    'Nc3 first keeps f2–f4 available, like a delayed King’s Gambit',
    'Vienna Gambit: f4 and fxe5 drive the f6-knight back and grab space',
    'Bc4 + Qh5 tricks against f7 when Black grabs e4',
    'The quiet g3 + Bg2 setup is a safe alternative',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'vie-b1',
          title: 'Vienna Gambit: 3.f4 d5',
          intro: 'The most popular reply to 2...Nf6 is the Vienna Gambit. Black’s best answer strikes back with ...d5.',
          line: `1. e4 e5 2. Nc3 {Develops and keeps the f-pawn free.} Nf6 3. f4 {The Vienna Gambit! [[f4e5]]} d5 {Black counters in the centre.} 4. fxe5 Nxe4 5. Nf3 {Defends e5 and develops.} Be7
          6. d4 O-O 7. Bd3 f5 {Supports the e4-knight.} 8. exf6 {En passant — opening the f-file.} Bxf6 9. O-O {Our rook joins on the open f-file.}`,
          summary: 'Vienna Gambit vs ...d5: fxe5, Nf3, d4, Bd3 — a big centre and active pieces.',
        },
        {
          id: 'vie-b2',
          title: '2...Nc6 3.Bc4',
          intro: 'Against 2...Nc6, develop the bishop to c4 and keep the game classical.',
          line: `1. e4 e5 2. Nc3 Nc6 3. Bc4 {Aiming at f7.} Nf6 4. d3 {Solid: protects e4 and opens the c1-bishop.} Bb4 5. Bg5 {Pin back!} h6 6. Bxf6 Bxc3+
          7. bxc3 Qxf6 8. Ne2 {Not f3 — keeping the f-pawn free to advance.} d6 9. O-O {Plans: f4 to open the f-file against Black’s king.}`,
          summary: 'Ne2 instead of Nf3 keeps f2–f4 possible — a key Vienna idea.',
        },
        {
          id: 'vie-b3',
          title: 'Meeting 2...Bc5',
          intro: 'If Black develops the bishop first, transpose to an open centre with Nf3 and d4.',
          line: `1. e4 e5 2. Nc3 Bc5 3. Nf3 d6 4. d4 {Open the centre while Black’s king is still at home.} exd4 5. Nxd4 Nf6 6. Bg5 {Pin.} h6 7. Bh4 O-O 8. Be2 {Simple, healthy development and more central space.}`,
          summary: 'Against ...Bc5, d4 opens the position with gain of space.',
        },
        {
          id: 'vie-b4',
          title: '2...Nc6 3.Bc4 Bc5 4.Qg4',
          intro: 'An aggressive answer: hit g7 with the queen.',
          line: `1. e4 e5 2. Nc3 Nc6 3. Bc4 Bc5 4. Qg4 {Double attack on g7.} Qf6 5. Nd5 Qxf2+ 6. Kd1 Kf8 7. Nh3 Qd4 8. d3 {Black’s queen is in danger.}`,
          summary: '4.Qg4 creates tactical threats on g7 and c7.',
        },
      ],
      quiz: [
        mv('1. e4 e5', 'Play the Vienna.', 'Nc3', '2.Nc3 is the Vienna Game.'),
        mv('1. e4 e5 2. Nc3 Nf6', 'Play the Vienna Gambit.', 'f4', '3.f4 is the Vienna Gambit.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. f4 d5', 'Take on e5.', 'fxe5', '4.fxe5 gains space; the knight must move.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4', 'Defend e5 with a developing move.', 'Nf3', '5.Nf3 develops and defends e5.'),
        ch('idea', '1. e4 e5 2. Nc3 Nc6 3. Bc4 Nf6 4. d3 Bb4 5. Bg5 h6 6. Bxf6 Bxc3+ 7. bxc3 Qxf6 8. Ne2', 'Why 8.Ne2 instead of Nf3?', ['To keep the f-pawn free for f4', 'To defend c3', 'To trap the queen', 'To prepare Ng1 later'], 0, 'With the knight on e2, f2–f4 opens lines for White.'),
        ch('name', '1. e4 e5 2. Nc3 Nf6 3. f4', 'What is this opening called?', ['Vienna Gambit', 'King’s Gambit', 'Danish Gambit', 'Evans Gambit'], 0, '2.Nc3 + 3.f4 is the Vienna Gambit.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'vie-i1',
          title: 'Frankenstein–Dracula',
          intro: 'After 3.Bc4 Nxe4 4.Qh5 the game turns wild: White wins the a8-rook, Black goes for White’s king.',
          line: `1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 {Black grabs the pawn.} 4. Qh5 {Threatens Qxf7#! [[h5f7]]} Nd6 5. Bb3 Nc6 6. Nb5 {Hitting d6 and c7.} g6
          7. Qf3 {Mate threat on f7 again.} f5 8. Qd5 {Threatens Qf7# once more.} Qe7 9. Nxc7+ Kd8 10. Nxa8 b6 {Black traps the knight on a8 and will fight for the initiative.}`,
          summary: 'Frankenstein–Dracula: White wins an exchange; Black gets activity. Know the Qh5–Qf3–Qd5 mate threats.',
        },
        {
          id: 'vie-i2',
          title: 'Vienna Gambit: 3...exf4',
          intro: 'If Black accepts the gambit, push e5 and regain the pawn with a nice endgame.',
          line: `1. e4 e5 2. Nc3 Nf6 3. f4 exf4 4. e5 {Kick the knight home.} Ng8 5. Nf3 d6 6. d4 dxe5 7. Qe2 {Pin on the e-file.} Bb4 8. Qxe5+ Qe7
          9. Qxe7+ Nxe7 10. Bxf4 {Pawn regained; White is better developed.}`,
          summary: 'Vs 3...exf4: e5!, Nf3, d4 and Qe2 recover the pawn with a pleasant position.',
        },
        {
          id: 'vie-i3',
          title: 'Vienna Gambit: 5.Qf3',
          intro: 'An aggressive alternative to 5.Nf3: attack the e4-knight at once.',
          line: `1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Qf3 {Hits the knight and f7.} Nc6 6. Bb5 {Pins and pressures the e4-knight's defender.} Nxc3 7. dxc3 Qh4+
          8. g3 Qe4+ 9. Qxe4 dxe4 10. Bxc6+ bxc6 11. Be3 {A comfortable endgame: Black's pawns are weak.}`,
          summary: '5.Qf3 leads to an early queen trade where White plays against Black’s broken queenside.',
        },
        {
          id: 'vie-i4',
          title: 'Vienna Gambit: 3...d6',
          intro: 'Black supports e5 passively. Develop and open the f-file.',
          line: `1. e4 e5 2. Nc3 Nf6 3. f4 d6 4. Nf3 Nc6 5. Bb5 Bd7 6. d3 exf4 7. Bxf4 {Easy play down the f-file.}`,
          summary: 'Against 3...d6, simple development gives a pleasant edge.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4', 'Threaten mate.', 'Qh5', '4.Qh5 threatens Qxf7#.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Nc6', 'Attack d6 and c7.', 'Nb5', '6.Nb5 eyes c7 and d6.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. f4 exf4', 'Kick the knight.', 'e5', '4.e5 sends the knight back to g8.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. f4 exf4 4. e5 Ng8 5. Nf3 d6 6. d4 dxe5', 'Pin along the e-file.', 'Qe2', '7.Qe2 will regain e5.'),
        ch('evaluate', '1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Nc6 6. Nb5 g6 7. Qf3 f5 8. Qd5 Qe7 9. Nxc7+ Kd8 10. Nxa8 b6', 'What’s the nature of this position?', ['Material for White, initiative for Black — very sharp', 'Quiet and equal', 'White is winning easily', 'Black is a rook up'], 0, 'White wins an exchange but the knight on a8 is trapped and Black has activity.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'vie-a1',
          title: 'Mieses Variation: 3.g3',
          intro: 'A quiet, positional Vienna: fianchetto the bishop and avoid sharp theory.',
          line: `1. e4 e5 2. Nc3 Nf6 3. g3 {Fianchetto.} d5 4. exd5 Nxd5 5. Bg2 {Pressure on the long diagonal.} Nxc3 6. bxc3 Bd6 7. Ne2 {Again keeping f4 possible.} O-O 8. O-O {Plans: d4 or f4, Rb1 hitting b7.}`,
          summary: 'g3 + Bg2 + Ne2 with f4 or d4 later — a solid, flexible Vienna.',
        },
        {
          id: 'vie-a2',
          title: '3.Bc4 Nxe4 4.Qh5 Nd6 5.Bb3 Be7',
          intro: 'The safe defence: Black returns the pawn for a calm game. White keeps a lead in development.',
          line: `1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Be7 {Calm defence.} 6. Nf3 Nc6 7. Nxe5 {Regaining the pawn.} Nxe5 8. Qxe5 O-O
          9. Nd5 {Hits e7 and c7.} Re8 10. O-O Bf8 11. Qf4 {Pressure on the kingside and f7.}`,
          summary: 'After 5...Be7 White regains the pawn and keeps active pieces.',
        },
        {
          id: 'vie-a3',
          title: 'Bc4 + f4 system',
          intro: 'Combine Bc4 and f4 for kingside pressure.',
          line: `1. e4 e5 2. Nc3 Nf6 3. Bc4 Bc5 4. d3 d6 5. f4 Nc6 6. Nf3 Bg4 7. Na4 Bb6 8. Nxb6 axb6 9. c3 {Bishop pair.}`,
          summary: 'Na4 trades off the c5/b6-bishop, giving White the bishop pair.',
        },
        {
          id: 'vie-a4',
          title: 'Paulsen: 2...Nc6 3.g3',
          intro: 'Fianchetto and play Nge2 and f4.',
          line: `1. e4 e5 2. Nc3 Nc6 3. g3 Bc5 4. Bg2 d6 5. Nge2 Nf6 6. O-O O-O 7. d3 {f4 next.}`,
          summary: 'The g3 Vienna: Bg2, Nge2, O-O and f4.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nc3 Nf6', 'Play the quiet fianchetto.', 'g3', '3.g3 is the Mieses Variation.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Be7 6. Nf3 Nc6', 'Regain the pawn.', 'Nxe5', '7.Nxe5 wins back the pawn.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Be7 6. Nf3 Nc6 7. Nxe5 Nxe5 8. Qxe5 O-O', 'Centralise the knight with tempo.', 'Nd5', '9.Nd5 hits e7 and c7.'),
        ch('idea', '1. e4 e5 2. Nc3 Nf6 3. g3 d5 4. exd5 Nxd5 5. Bg2 Nxc3 6. bxc3 Bd6 7. Ne2', 'Why Ne2 here?', ['Keep the f-pawn free to push f4', 'Protect d4', 'Prepare Ng1', 'Defend the c3 pawn'], 0, 'Again: the knight on e2 doesn’t block f4.'),
        ch('plan', '1. e4 e5 2. Nc3 Nf6 3. g3 d5 4. exd5 Nxd5 5. Bg2 Nxc3 6. bxc3 Bd6 7. Ne2 O-O 8. O-O', 'Which is a typical White plan?', ['Rb1 hitting b7, then d4 or f4', 'h4–h5 storm', 'Qh5 and mate on h7', 'Trade all pieces'], 0, 'The Bg2 + Rb1 combo pressures b7.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'vie-p1',
          title: 'Vienna Gambit: 5.d3',
          intro: 'The sharpest way to fight for the e4-square: kick the knight with d3.',
          line: `1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. d3 {Challenge the knight immediately.} Nxc3 6. bxc3 d4 {Black gains space and hits c3.} 7. Nf3 Nc6
          8. Be2 Bc5 9. O-O {The f-file and e5-pawn give White attacking chances.}`,
          summary: '5.d3 Nxc3 6.bxc3: White accepts a damaged structure for the half-open f-file and the e5-wedge.',
        },
        {
          id: 'vie-p2',
          title: 'Frankenstein–Dracula deep',
          intro: 'Continue the wild line: Black sacrifices to build an attack while White tries to free the a8-knight.',
          line: `1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Nc6 6. Nb5 g6 7. Qf3 f5 8. Qd5 Qe7 9. Nxc7+ Kd8 10. Nxa8 b6
          11. d3 {Opening the bishop.} Bb7 12. h4 {Counterplay on the kingside.} f4 13. Qf3 Nd4 {Hitting the queen.} 14. Qg4 {Staying active.} Bh6`,
          summary: 'Frankenstein–Dracula is a theoretical mess: White should know d3, h4 and Qg4 to keep balance.',
        },
        {
          id: 'vie-p3',
          title: 'Vienna Gambit: 5...Bg4',
          intro: 'Black pins the f3-knight. Use Qe2 and long castling.',
          line: `1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Nf3 Bg4 6. Qe2 Nxc3 7. dxc3 c6 8. Bf4 Nd7 9. O-O-O`,
          summary: 'Against ...Bg4, Qe2 and O-O-O put pressure on the d-file.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4', 'Challenge the knight with a pawn.', 'd3', '5.d3 is the sharpest try.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Nc6 6. Nb5 g6 7. Qf3 f5', 'Renew the mate threat.', 'Qd5', '8.Qd5 threatens Qf7#.'),
        mv('1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Nc6 6. Nb5 g6 7. Qf3 f5 8. Qd5 Qe7', 'Take with check.', 'Nxc7+', '9.Nxc7+ forks king and rook.'),
        ch('evaluate', '1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. d3 Nxc3 6. bxc3 d4', 'What does White get for the doubled c-pawns?', ['The half-open f-file and the e5 wedge', 'An extra piece', 'Nothing at all', 'A passed a-pawn'], 0, 'Kingside play compensates for the structure.'),
        ch('mistake', '1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5', 'Which black reply loses immediately?', ['4...Nf6??', '4...Nd6', 'Both are fine', 'Neither is legal'], 0, '4...Nf6?? attacks the queen but allows 5.Qxf7# — the c4-bishop supports the queen. 4...Nd6 covers f7 and hits the bishop.'),
      ],
    },
  ],
};

export default vienna;
