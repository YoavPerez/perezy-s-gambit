import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const ruyLopez: Opening = {
  id: 'ruy-lopez',
  name: 'Ruy Lopez (Spanish)',
  side: 'white',
  group: '1.e4 openings',
  eco: 'C60–C99',
  moves: '1. e4 e5 2. Nf3 Nc6 3. Bb5',
  difficulty: 2,
  summary:
    'The king of 1.e4 e5 openings. White pressures the knight that defends e5 and builds long-lasting pressure. Played by every world champion.',
  ideas: [
    'Bb5 attacks the defender of e5 — indirect pressure on the centre',
    'Typical setup: O-O, Re1, c3, h3 and d4',
    'The bishop often retreats a4 → b3 → c2 aiming at the kingside',
    'Knight manoeuvre Nbd2–f1–g3 supports a kingside attack',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'ruy-b1',
          title: 'Morphy Defence: the Closed Ruy',
          intro: 'The main road of the Spanish. Black kicks the bishop with ...a6, and both sides build up slowly.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 {The Spanish bishop attacks the knight that defends e5. [[b5c6]]} a6 {Morphy Defence: asking the bishop a question.}
          4. Ba4 {Keep the pin-like pressure. (4.Bxc6 is the Exchange Variation.)} Nf6 5. O-O {Castle first — e4 looks loose but Black can’t safely grab it yet.} Be7
          6. Re1 {Now e4 is defended and Bxc6 + Nxe5 becomes a real threat.} b5 {Black gets rid of the pressure.} 7. Bb3 {The bishop moves to the a2–g8 diagonal, aiming at f7.} d6
          8. c3 {Prepares d4 and gives the bishop a retreat on c2.} O-O 9. h3 {Prevents ...Bg4, so d4 can be played without the knight being pinned.}`,
          summary: 'Closed Ruy blueprint: Bb5–a4–b3, O-O, Re1, c3, h3, d4. Learn it once and you’ll recognise it in thousands of games.',
        },
        {
          id: 'ruy-b2',
          title: 'Exchange Variation',
          intro: 'White gives the bishop for a knight to damage Black’s pawns, aiming for a better endgame with the healthy kingside majority.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 {The Exchange Variation.} dxc6 {Recapturing towards the centre opens lines for Black’s bishops.}
          5. O-O {Not 5.Nxe5? Qd4! forking knight and e4, winning the pawn back.} f6 {Solidly protects e5.}
          6. d4 {Open the centre while we are better developed.} exd4 7. Nxd4 c5 8. Nb3 {Offering a queen trade: the endgame favours White’s 4 vs 3 kingside majority.} Qxd1 9. Rxd1`,
          summary: 'In the Exchange Ruy, White’s pawn majority on the kingside can create a passed pawn in the endgame, while Black’s queenside majority is crippled.',
        },
        {
          id: 'ruy-b3',
          title: 'Steinitz Defence (3...d6)',
          intro: 'Black holds e5 with ...d6. Increase pressure with d4 and Nc3.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 {Solid but cramped.} 4. d4 {Hit e5 right away.} Bd7 5. Nc3 Nf6 6. O-O Be7 7. Re1 exd4 {Black gives up the centre.}
          8. Nxd4 O-O 9. Bf1 {Keep the bishop; White has more space.} Re8 10. h3`,
          summary: 'Versus the Steinitz, d4 + Nc3 + Re1 forces Black to give up the centre.',
        },
        {
          id: 'ruy-b4',
          title: 'Schliemann (3...f5): 4.d3',
          intro: 'Black counter-attacks immediately. The calm 4.d3 keeps everything under control.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 f5 {The Schliemann.} 4. d3 {Solid: no tactics on e4.} fxe4 5. dxe4 Nf6 6. O-O Bc5 7. Nc3 d6 8. Bc4 {Black’s king is weakened on the a2–g8 diagonal.}`,
          summary: 'Versus the Schliemann, 4.d3 and Bc4 exploit the weakened light squares.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6', 'Play the Ruy Lopez.', 'Bb5', '3.Bb5 attacks the knight defending e5.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6', 'Keep the bishop and the tension.', 'Ba4', '4.Ba4 maintains pressure on c6.'),
        ch('mistake', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. Nxe5', 'Why is 5.Nxe5 a mistake?', ['5...Qd4! forks the knight and e4', 'It hangs the queen', 'It allows ...Bb4+ winning a rook', 'It’s actually the best move'], 0, '5...Qd4 attacks e5 and e4 at once — Black regains the pawn with a nice position.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5', 'The bishop is attacked. Retreat to the best diagonal.', 'Bb3', '7.Bb3 points at f7.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O', 'Why does White play h3 before d4?', ['To stop ...Bg4 pinning the f3-knight', 'To prepare g4–g5', 'To give the king air against back-rank mates only', 'To attack the black king immediately'], 0, 'Without h3, ...Bg4 would pin the knight and increase pressure on d4.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6', 'What is White’s long-term trump in the Exchange Variation?', ['A healthy kingside pawn majority for the endgame', 'The bishop pair', 'A lead in development of three tempi', 'An extra pawn'], 0, 'Black’s doubled c-pawns can’t make a passed pawn; White’s 4 vs 3 on the kingside can.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'ruy-i1',
          title: 'The Berlin Wall',
          intro: 'The Berlin Defence (3...Nf6) made famous by Kramnik. White gets a queenless middlegame with a small edge.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 {The Berlin Defence.} 4. O-O {Calm: e4 can be won back.} Nxe4 5. d4 {Open the centre to exploit the loose knight.} Nd6
          6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ {Into the "Berlin endgame".} Kxd8 {Black has lost castling rights but owns the bishop pair.}
          9. Nc3 {White aims to use the kingside majority (e5, f-, g-, h-pawns).} Ke8 10. h3 {Prevents ...Ng4/...Bg4 and prepares g4 to kick the f5-knight.} h5`,
          summary: 'Berlin endgame: White has the kingside majority and the e5 outpost; Black has two bishops. Moves like h3, Rd1, Ne2/g4 are typical.',
        },
        {
          id: 'ruy-i2',
          title: 'The Open Ruy Lopez',
          intro: 'Black grabs e4 with 5...Nxe4 and gets active pieces. White hits back with d4 and the e5 pawn wedge.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Nxe4 {The Open Variation.} 6. d4 {Open lines while Black’s king is still in the centre.} b5
          7. Bb3 d5 {Black supports the e4-knight.} 8. dxe5 Be6 9. c3 {Keeps the bishop’s retreat and prepares Bc2.} Bc5 10. Nbd2 O-O
          11. Bc2 {Pressure on e4 — White will challenge the strong knight.}`,
          summary: 'In the Open Ruy, White’s e5 pawn gives space; the plan is to undermine the e4-knight with Nbd2 and Bc2.',
        },
        {
          id: 'ruy-i3',
          title: 'Classical Defence (3...Bc5)',
          intro: 'Black develops the bishop actively. Use c3 and d4 to gain time on it.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. O-O Nd4 {Black trades to relieve pressure.} 5. Nxd4 Bxd4 6. c3 {Gaining time.} Bb6 7. d4 c6 8. Ba4 d6 9. Na3 {Heading for c4.}`,
          summary: 'Against ...Bc5: c3 and d4 build the centre with tempo on the bishop.',
        },
        {
          id: 'ruy-i4',
          title: 'Cozio (3...Nge7)',
          intro: 'Black supports c6 with the knight. Build the centre with c3 and d4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nge7 4. O-O g6 5. c3 Bg7 6. d4 exd4 7. cxd4 d5 8. exd5 Nxd5 9. Re1+ Be6 10. Bg5 {Active pieces and pressure on Black’s uncastled king.}`,
          summary: 'Against the Cozio, c3 and d4 open lines before Black castles.',
        },
      ],
      quiz: [
        ch('name', '1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6', 'Which defence is this?', ['Berlin Defence', 'Morphy Defence', 'Schliemann Gambit', 'Steinitz Defence'], 0, '3...Nf6 is the Berlin.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4', 'Open the centre against the loose knight.', 'd4', '5.d4 is the main line (5.Re1 is also possible).'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5', 'Enter the famous Berlin endgame.', 'Qxd8+', '8.Qxd8+ Kxd8 leads to the Berlin endgame.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Nxe4', 'React to the Open Variation.', 'd4', '6.d4! strikes while Black is undeveloped.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 8. Qxd8+ Kxd8 9. Nc3 Ke8', 'What is White’s typical plan in the Berlin endgame?', ['Use the kingside majority and the e5 pawn, with h3/g4 and Rd1', 'Attack the black king with a queen sacrifice', 'Play a4–a5 and nothing else', 'Trade all pawns for a draw'], 0, 'White’s trump is the kingside majority; g4 can harass the f5-knight.'),
        ch('evaluate', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Nxe4 6. d4 b5 7. Bb3 d5 8. dxe5 Be6', 'How is this Open Ruy position assessed?', ['Balanced: White has space, Black has active pieces', 'Black is clearly winning', 'White is winning a piece', 'White is lost — the king is exposed'], 0, 'The Open Ruy is fully playable for both sides.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'ruy-a1',
          title: 'Closed Ruy: the Chigorin',
          intro: 'One of the richest systems in chess. Black gains space on the queenside; White builds the centre and goes for the kingside.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Na5 {Chigorin: hunting the bishop and freeing the c-pawn.}
          10. Bc2 {The bishop stays aimed at the kingside.} c5 11. d4 Qc7 12. Nbd2 cxd4 13. cxd4 Nc6 {Pressure on d4.}
          14. Nb3 {Defends d4 and frees d2 for the bishop.} a5 15. Be3 a4 16. Nbd2 {The knight returns — the a4-pawn may be a target later.}`,
          summary: 'Chigorin: ...Na5, ...c5, ...Qc7. White answers with Bc2, d4, Nbd2 and keeps central tension. Know when to close with d5.',
        },
        {
          id: 'ruy-a2',
          title: 'Anti-Marshall with 8.a4',
          intro: 'If Black castles early (7...O-O), the Marshall Attack (8.c3 d5!?) is possible. Many players sidestep it with 8.a4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O {Black is ready for the Marshall Attack after 8.c3 d5.}
          8. a4 {The Anti-Marshall: pressure on b5 before Black can play ...d5.} b4 {Black gains space but the c-pawn is now backward.}
          9. d3 {Solid: we no longer need c3 – d4.} d6 10. a5 {Fixes the queenside pawns and gives the bishop the a4 retreat square.}`,
          summary: '8.a4 avoids the Marshall gambit and creates queenside targets. After ...b4, a5 freezes Black’s queenside.',
        },
        {
          id: 'ruy-a3',
          title: 'Archangelsk (6...Bb7)',
          intro: 'Black develops the bishop to b7 aiming at e4. Keep the centre with c3 and d4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O b5 6. Bb3 Bb7 7. Re1 Bc5 8. c3 d6 9. d4 Bb6 10. Bg5 h6 11. Bh4 {Pressure on f6 and the centre.}`,
          summary: 'Archangelsk: d4 and Bg5 put pressure on Black’s f6/e5 complex.',
        },
        {
          id: 'ruy-a4',
          title: 'Bird’s Defence (3...Nd4)',
          intro: 'Black trades a knight to get a pawn on d4. Castle and play against it.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nd4 4. Nxd4 exd4 5. O-O c6 6. Bc4 Nf6 7. Re1 d6 8. c3 {Undermine the d4-pawn.}`,
          summary: 'Versus Bird’s Defence, Nxd4, O-O and c3 target the d4-pawn.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Na5', 'Where does the bishop go?', 'Bc2', 'Bc2 keeps the bishop on the b1–h7 diagonal.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O', 'Avoid the Marshall Attack.', ['a4', 'h3', 'd3'], '8.a4, 8.h3 and 8.d3 all sidestep 8.c3 d5. 8.a4 is the most testing.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5', 'What is Black doing with 8...d5?', ['The Marshall Attack: a pawn sacrifice for a kingside attack', 'Blundering the d-pawn for nothing', 'Forcing a queen trade', 'Preparing queenside castling'], 0, 'The Marshall gives a pawn for a long-term initiative.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. a4 b4 9. d3 d6', 'Fix the queenside.', 'a5', '10.a5 fixes b4/a6 and prepares Ba4.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Na5 10. Bc2 c5 11. d4 Qc7 12. Nbd2', 'What is White’s typical piece manoeuvre in this structure?', ['Nd2–f1–g3 towards the kingside', 'Nd2–b1–a3', 'Qd1–a4', 'Ra1–a3–g3 immediately'], 0, 'The queen’s knight goes f1–g3 (or e3) to support the kingside.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'ruy-p1',
          title: 'The Breyer Variation',
          intro: 'Spassky’s favourite: Black reroutes the knight back to b8 and d7. Deep strategic play.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 {The Breyer: the knight goes back to re-route via d7.}
          10. d4 Nbd7 11. Nbd2 Bb7 12. Bc2 Re8 13. Nf1 {The knight tour begins.} Bf8 14. Ng3 g6 {Black solidifies the kingside and prepares ...Bg7.}
          15. a4 {Queenside pressure.} c5 16. d5 {Close the centre; play moves to the wings.}`,
          summary: 'Breyer: ...Nb8–d7, ...Bb7, ...Re8, ...Bf8, ...g6. White plays Nf1–g3, a4 and often d5, then expands on both wings.',
        },
        {
          id: 'ruy-p2',
          title: 'The Zaitsev Variation',
          intro: 'Karpov’s weapon: Black piles up on e4 with ...Bb7 and ...Re8. Sharp play after White’s 17.Ra3 rook lift.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Bb7 {The Zaitsev.}
          10. d4 Re8 {Pressure on e4.} 11. Nbd2 Bf8 12. a4 h6 13. Bc2 exd4 14. cxd4 Nb4 {The knight goes for the c2-bishop.}
          15. Bb1 c5 16. d5 Nd7 17. Ra3 {The famous rook lift to the kingside via a3!}`,
          summary: 'Zaitsev: watch out for repetition with Ng5 ...Rf8 Nf3 ...Re8. In the main line, Ra3 swings the rook into the attack.',
        },
        {
          id: 'ruy-p3',
          title: 'Modern 6.d3',
          intro: 'A flexible modern approach: avoid the Marshall and Open with d3.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. d3 {Solid and flexible.} b5 7. Bb3 d6 8. a4 Bd7 9. c3 O-O 10. Bc2 {Re1, Nbd2–f1–g3 next.}`,
          summary: '6.d3 gives a slow, rich middlegame without heavy theory.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. Nbd2 Bb7 12. Bc2 Re8', 'Continue the standard knight manoeuvre.', 'Nf1', '13.Nf1 heading to g3.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Bb7 10. d4 Re8 11. Nbd2 Bf8 12. a4 h6 13. Bc2 exd4 14. cxd4 Nb4', 'Keep your bishop.', 'Bb1', '15.Bb1 keeps the important light-squared bishop.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Bb7 10. d4 Re8 11. Nbd2 Bf8 12. a4 h6 13. Bc2 exd4 14. cxd4 Nb4 15. Bb1 c5 16. d5 Nd7', 'Play the thematic rook lift.', 'Ra3', '17.Ra3! brings the rook to the kingside.'),
        ch('name', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8', 'Name this variation.', ['Breyer Variation', 'Zaitsev Variation', 'Chigorin Variation', 'Marshall Attack'], 0, '9...Nb8 is the Breyer.'),
        ch('name', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Bb7', 'Name this variation.', ['Zaitsev Variation', 'Breyer Variation', 'Smyslov Variation', 'Open Variation'], 0, '9...Bb7 with ...Re8 is the Zaitsev.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Nb8 10. d4 Nbd7 11. Nbd2 Bb7 12. Bc2 Re8 13. Nf1 Bf8 14. Ng3 g6 15. a4 c5', 'Why does White often play d5 here?', ['Close the centre and play on the wings with space', 'Win a pawn by force', 'Open the a-file', 'Free the c2-bishop’s diagonal'], 0, 'd5 gains space and locks the centre, shifting play to the flanks.'),
      ],
    },
  ],
};

export default ruyLopez;
