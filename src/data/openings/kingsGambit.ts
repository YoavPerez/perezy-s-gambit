import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const kingsGambit: Opening = {
  id: 'kings-gambit',
  name: 'King’s Gambit',
  side: 'white',
  group: '1.e4 openings',
  eco: 'C30–C39',
  moves: '1. e4 e5 2. f4',
  difficulty: 3,
  summary:
    'The romantic gambit: give the f-pawn to deflect Black’s e-pawn, build a big centre with d4 and attack down the f-file.',
  ideas: [
    'Deflect the e5-pawn, then play d4 for a full centre',
    'The f-file opens for the rook after O-O — f7 is the target',
    'Against ...g5, undermine the pawn chain with h4',
    'Beware the e1–h4 diagonal: ...Qh4+ tricks are everywhere',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'kg-b1',
          title: 'Modern Defence: 3...d5',
          intro: 'Black’s most principled reply returns a pawn to free the pieces. White develops naturally.',
          line: `1. e4 e5 2. f4 {Offering the f-pawn to deflect e5. [[f4e5]]} exf4 3. Nf3 {Stops ...Qh4+.} d5 {Counter-strike in the centre.} 4. exd5 Nf6
          5. Bb5+ {Develops with tempo.} c6 6. dxc6 bxc6 7. Bc4 Nd5 {Black’s knight eyes e3 and the f4-pawn.} 8. O-O Bd6 9. Nc3 {Develop and challenge the d5-knight.}`,
          summary: '3.Nf3 prevents ...Qh4+. Against 3...d5, simple development and castling are best.',
        },
        {
          id: 'kg-b2',
          title: 'Declined: 2...Bc5',
          intro: 'The classical decline: Black’s bishop stops White castling. Never play fxe5 too early!',
          line: `1. e4 e5 2. f4 Bc5 {Controls g1 — White’s king can’t castle yet.} 3. Nf3 {Not 3.fxe5?? Qh4+!} d6 4. c3 {Prepare d4 to kick the bishop.} Nf6 5. d4 exd4
          6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 {The knight now defends e4.} Qe7 9. Bd3 {A big pawn centre for White.}`,
          summary: 'Versus 2...Bc5: Nf3, c3 and d4 build a broad centre. Avoid fxe5 while ...Qh4+ works.',
        },
        {
          id: 'kg-b3',
          title: 'Falkbeer Countergambit',
          intro: 'Black strikes back with 2...d5 and ...e4. Undermine the e4-pawn with d3.',
          line: `1. e4 e5 2. f4 d5 3. exd5 e4 {A wedge in White’s position.} 4. d3 {Attack it right away.} Nf6 5. dxe4 Nxe4 6. Nf3 Bc5 7. Qe2 {Pins the knight on the e-file.} Bf5
          8. Nc3 Qe7 9. Be3 Bxe3 10. Qxe3 Nxc3 11. Qxe7+ Kxe7 12. bxc3 {An endgame where White keeps the extra d5-pawn.}`,
          summary: 'Against the Falkbeer, d3! dissolves the e4-wedge; Qe2 pins along the e-file.',
        },
        {
          id: 'kg-b4',
          title: 'KGA: 3...Nc6',
          intro: 'Black develops and keeps the pawn. Strike with d4 and d5.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 Nc6 4. d4 d5 5. exd5 Qxd5 6. Nc3 Qa5 7. Bxf4 Bg4 8. Bb5 {Pin the c6-knight so Black can't hit d4. Pawn regained and easy development. (8.Be2? O-O-O hits d4 at once.)}`,
          summary: 'Versus 3...Nc6, d4 and Bxf4 recover the pawn with a nice centre.',
        },
      ],
      quiz: [
        mv('1. e4 e5', 'Play the King’s Gambit.', 'f4', '2.f4 offers a pawn to deflect e5.'),
        mv('1. e4 e5 2. f4 exf4', 'Stop ...Qh4+ and develop.', 'Nf3', '3.Nf3 controls h4.'),
        mv('1. e4 e5 2. f4 d5 3. exd5 e4', 'Undermine the wedge.', 'd3', '4.d3 hits the e4-pawn.'),
        ch('mistake', '1. e4 e5 2. f4 Bc5', 'Why is 3.fxe5 a blunder?', ['3...Qh4+ wins: 4.g3 Qxe4+ forks king and rook', 'It loses the e4-pawn only', 'It is illegal', 'It allows ...Bxg1'], 0, 'After 3.fxe5?? Qh4+ 4.g3 Qxe4+ Black wins the h1-rook.'),
        mv('1. e4 e5 2. f4 Bc5 3. Nf3 d6', 'Prepare d4.', 'c3', '4.c3 supports d4 and kicks the bishop.'),
        ch('idea', '1. e4 e5 2. f4 exf4 3. Nf3', 'What is White’s main aim after accepting the gambit?', ['Build a centre with d4 and use the f-file', 'Win the f4 pawn back immediately', 'Castle queenside', 'Trade queens'], 0, 'd4, Bc4 and O-O are the plan; the f4-pawn often falls later.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'kg-i1',
          title: 'Kieseritzky Gambit',
          intro: 'When Black defends f4 with ...g5, hit the chain with h4 and jump into e5.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 g5 {Holding the extra pawn.} 4. h4 {Undermine the chain.} g4 5. Ne5 {The Kieseritzky. [[e5f7]]} Nf6 6. Bc4 d5
          7. exd5 Bd6 8. d4 Nh5 {Black protects f4 again; a sharp, balanced fight.}`,
          summary: 'Kieseritzky: h4! and Ne5 hit Black’s pawn chain and f7.',
        },
        {
          id: 'kg-i2',
          title: 'Fischer Defence (3...d6)',
          intro: 'Fischer’s “bust” takes e5 away from the knight. White builds the centre and attacks the g-pawns.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 d6 {Covers e5.} 4. d4 g5 5. h4 g4 6. Ng1 {The knight retreats but White’s centre is huge.} f3 7. gxf3 Be7
          8. Be3 Bxh4+ 9. Kd2 {The king is safe enough behind the centre.} gxf3 10. Qxf3 {All pawns are back and White leads in development.}`,
          summary: 'Versus Fischer’s 3...d6: d4 and h4, even Ng1 — the centre and open lines compensate.',
        },
        {
          id: 'kg-i3',
          title: 'Bishop’s Gambit (3.Bc4)',
          intro: 'Develop the bishop first and accept a king walk if Black checks — f7 is the target.',
          line: `1. e4 e5 2. f4 exf4 3. Bc4 {Aiming at f7.} Nf6 4. Nc3 c6 5. Bb3 d5 6. exd5 cxd5 7. d4 Bd6 8. Nge2 {Wins the f4-pawn back soon.} O-O 9. O-O g5`,
          summary: 'Bishop’s Gambit: Bc4, Nc3, d4 and Nge2 — win the f4-pawn back with central control.',
        },
        {
          id: 'kg-i4',
          title: 'Declined: 2...Nf6',
          intro: 'Black counter-attacks e4. Take on e5 and kick the knight with d3.',
          line: `1. e4 e5 2. f4 Nf6 3. fxe5 Nxe4 4. Nf3 d6 5. d3 Nc5 6. exd6 Bxd6 7. d4 Ne6 {White has a big centre.}`,
          summary: 'Against 2...Nf6, fxe5 and d3/d4 give White the centre.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5', 'Undermine the pawn chain.', 'h4', '4.h4 hits g5.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4', 'Play the Kieseritzky.', 'Ne5', '5.Ne5 centralises and hits f7/g4.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3 d6', 'Grab the centre.', 'd4', '4.d4 builds a big centre.'),
        ch('name', '1. e4 e5 2. f4 exf4 3. Bc4', 'What is this called?', ['Bishop’s Gambit', 'Muzio Gambit', 'Kieseritzky Gambit', 'Falkbeer'], 0, '3.Bc4 is the Bishop’s Gambit.'),
        ch('idea', '1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4', 'What does 4.h4 do?', ['Attacks the g5 pawn, which defends f4', 'Prepares Rh3', 'Prevents ...Qh4+', 'Prepares long castling'], 0, 'The g5-pawn props up f4; h4 undermines it.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'kg-a1',
          title: 'Muzio Gambit',
          intro: 'The most romantic line: give a whole knight for a huge lead in development and the f-file.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 g5 4. Bc4 g4 5. O-O {Ignoring the attack on f3!} gxf3 6. Qxf3 {A piece down, but f7 is under fire.} Qf6
          7. d3 {Calm development: Bxf4 and Nc3 follow, and all pieces aim at f7. (7.e5?! Qxe5 gives Black too much.)} Nc6 8. Bxf4 {Win back a pawn and open the f-file toward f7.} d6 9. Nc3 {A piece down, but White's development is huge. Objectively Black is better — this gambit is about practical chances.}`,
          summary: 'Muzio: sacrifice the knight with O-O, then flood the position with pieces. Objectively dubious — a practical weapon only.',
        },
        {
          id: 'kg-a2',
          title: 'Cunningham Defence (3...Be7)',
          intro: 'Black threatens ...Bh4+. Play e5 and d4 to grab space and keep the initiative.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 Be7 {Eyeing ...Bh4+.} 4. Bc4 Nf6 5. e5 {Kick the knight.} Ng4 6. d4 d5 7. Bb3 c5 8. O-O Nc6 9. c3 {Solid centre; Bxf4 comes soon.}`,
          summary: 'Against the Cunningham, a quick e5 + d4 keeps the centre and gets the f4-pawn back later.',
        },
        {
          id: 'kg-a3',
          title: 'Becker Defence (3...h6)',
          intro: 'Black prepares ...g5. Hit it with h4 and g3.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 h6 4. d4 g5 5. h4 Bg7 6. g3 d6 7. gxf4 g4 8. Ng1 {Big centre, open lines.}`,
          summary: 'Versus the Becker, h4 and g3 undermine the f4/g5 chain.',
        },
        {
          id: 'kg-a4',
          title: 'Schallopp (3...Nf6)',
          intro: 'Black develops. Gain space with e5 and Qe2.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 Nf6 4. e5 Nh5 5. Qe2 Be7 6. d4 O-O 7. g4 {Trap the h5-knight’s retreat.} fxg3 8. Qg2 {Not 8.Qf2?? gxf2+. The queen recovers g3 and eyes the h5-knight.}`,
          summary: 'Schallopp: e5, Qe2, d4 and g4 harass the h5-knight. After ...fxg3, Qg2 — never Qf2?? gxf2+.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5 4. Bc4 g4', 'Play the Muzio sacrifice.', 'O-O', '5.O-O gives up the f3-knight.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5 4. Bc4 g4 5. O-O gxf3', 'Recapture and attack f7.', 'Qxf3', '6.Qxf3 lines up on f7.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5 4. Bc4 g4 5. O-O gxf3 6. Qxf3 Qf6', 'Deflect the queen.', 'e5', '7.e5! opens lines.'),
        ch('evaluate', '1. e4 e5 2. f4 exf4 3. Nf3 g5 4. Bc4 g4 5. O-O gxf3 6. Qxf3', 'What does White have for the piece?', ['A big lead in development and an attack on f7', 'Nothing — it’s a blunder', 'An extra queen', 'A better endgame'], 0, 'Classic compensation: open f-file and fast development.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3 Be7 4. Bc4 Nf6', 'Gain space with tempo.', 'e5', '5.e5 kicks the knight.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'kg-p1',
          title: 'Kieseritzky: 5...d6',
          intro: 'Black can kick the knight with ...d6 instead. White returns via d3 and wins back the f4-pawn.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Nf6 6. d4 d6 7. Nd3 {Eyeing f4.} Nxe4 8. Bxf4 Bg7 9. Nc3 Nxc3 10. bxc3 {Bishop pair and open lines.}`,
          summary: 'In the Kieseritzky, d4 + Nd3 + Bxf4 recovers material with active pieces.',
        },
        {
          id: 'kg-p2',
          title: 'Bishop’s Gambit: 3...d5',
          intro: 'Black returns the pawn to open lines. White steers into a balanced endgame with the bishop pair.',
          line: `1. e4 e5 2. f4 exf4 3. Bc4 d5 4. Bxd5 Nf6 5. Nc3 Bb4 6. Nf3 Bxc3 7. dxc3 c6 8. Bc4 Qxd1+ 9. Kxd1 {Two bishops; White will win back f4 with Bxf4.}`,
          summary: 'Bishop’s Gambit vs ...d5: accept the queen trade — the bishop pair and the f4-pawn give White the edge.',
        },
        {
          id: 'kg-p3',
          title: 'Kieseritzky: 5...Bg7',
          intro: 'Black protects the g-pawn indirectly. Regain material with d4 and Nxg4.',
          line: `1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Bg7 6. d4 d6 7. Nxg4 Bxg4 8. Qxg4 Bxd4 9. Nc3`,
          summary: 'Against 5...Bg7, d4 and Nxg4 recover the pawn with active pieces.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Nf6 6. d4 d6', 'Where does the knight go?', 'Nd3', '7.Nd3 eyes f4.'),
        mv('1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Nf6 6. d4 d6 7. Nd3 Nxe4', 'Win back a pawn.', 'Bxf4', '8.Bxf4 regains material.'),
        mv('1. e4 e5 2. f4 exf4 3. Bc4 d5', 'Take the pawn.', 'Bxd5', '4.Bxd5 is the main line.'),
        ch('plan', '1. e4 e5 2. f4 exf4 3. Bc4 d5 4. Bxd5 Nf6 5. Nc3 Bb4 6. Nf3 Bxc3 7. dxc3 c6 8. Bc4 Qxd1+ 9. Kxd1', 'What is White’s next goal?', ['Regain the f4-pawn with Bxf4', 'Push h4–h5', 'Return the king to e1 to castle', 'Play Rf1 and Rf8'], 0, 'With Bxf4 White equalises material and keeps the bishops.'),
        ch('idea', '1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Nf6 6. d4', 'Why 6.d4?', ['Builds the centre and opens the c1-bishop to take f4', 'Prepares d5', 'Stops ...Nh5', 'Defends e5'], 0, 'd4 supports the e5-knight and frees the c1-bishop towards f4.'),
      ],
    },
  ],
};

export default kingsGambit;
