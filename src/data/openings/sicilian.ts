import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const sicilian: Opening = {
  id: 'sicilian',
  name: 'Sicilian Defence',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'B20–B99',
  moves: '1. e4 c5',
  difficulty: 3,
  summary:
    'The most popular and combative answer to 1.e4. Black fights for d4 from the side and creates an unbalanced game with winning chances for both sides.',
  ideas: [
    'Trade the c-pawn for White’s d-pawn: Black gets the extra central pawn',
    'The half-open c-file is Black’s highway for counterplay',
    'Najdorf (...a6), Dragon (...g6) and Sveshnikov (...e5) are the main systems',
    'Opposite-side castling races: be faster on your wing!',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'sic-b1',
          title: 'Open Sicilian: the Najdorf',
          intro: 'The most famous line. Black plays the flexible 5...a6 and then decides between ...e5 and ...e6.',
          line: `1. e4 c5 {The Sicilian: c5 controls d4 from the side. ((d4))} 2. Nf3 d6 {Prepares ...Nf6 without allowing e5.} 3. d4 cxd4 {Trade a wing pawn for a centre pawn.}
          4. Nxd4 Nf6 {Attack e4 with tempo.} 5. Nc3 a6 {The Najdorf! It controls b5 and prepares ...e5 or ...b5.}
          6. Be3 e5 {Kick the knight and grab central space.} 7. Nb3 Be6 {Control d5, the key square.} 8. f3 Be7
          9. Qd2 O-O 10. O-O-O Nbd7 {Opposite castling: White attacks on the kingside, Black on the queenside with ...b5–b4.}`,
          summary: 'Najdorf with ...e5: control d5 with ...Be6, then race with ...b5. The d5 square is everything.',
        },
        {
          id: 'sic-b2',
          title: 'Against the Alapin (2.c3)',
          intro: 'Many players avoid the Open Sicilian with 2.c3, aiming for d4. The 2...Nf6 reply hits e4 right away.',
          line: `1. e4 c5 2. c3 {The Alapin: White wants d4 with a pawn.} Nf6 {Attack e4 immediately.} 3. e5 Nd5 {The knight is safe and central.}
          4. d4 cxd4 5. Nf3 Nc6 {Pressure on d4.} 6. cxd4 d6 {Undermine e5.} 7. Bc4 Nb6 {Attack the bishop.} 8. Bb5 dxe5 9. Nxe5 Bd7 {Black is fine: the e5-knight will be challenged.}`,
          summary: 'Versus 2.c3: 2...Nf6! and ...Nd5. Undermine e5 with ...d6 and develop freely.',
        },
        {
          id: 'sic-b3',
          title: 'vs the Closed Sicilian',
          intro: 'White plays Nc3, g3 and d3. Mirror the fianchetto and strike with ...e5.',
          line: `1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. Be3 e5 {Control d4.} 7. Qd2 Nge7 {Keep f5 open for the f-pawn.}`,
          summary: 'Against the Closed: ...g6, ...Bg7, ...d6, ...e5 and ...Nge7.',
        },
        {
          id: 'sic-b4',
          title: 'vs the Bowdler Attack (2.Bc4)',
          intro: 'White aims the bishop at f7. Blunt it with ...e6 and expand with ...a6/...d5.',
          line: `1. e4 c5 2. Bc4 {The Bowdler Attack.} e6 {Blunt the bishop.} 3. Nc3 a6 {Prepares ...b5 or ...d5.} 4. a4 Nc6 5. d3 Nf6 6. Nf3 d5 {Central break with tempo.} 7. exd5 exd5 8. Bb3 Be7 9. O-O O-O`,
          summary: 'Against 2.Bc4: ...e6, ...a6 and ...d5 neutralise the bishop.',
        },
      ],
      quiz: [
        mv('1. e4', 'Play the Sicilian Defence.', 'c5', '1...c5 fights for d4 from the side.'),
        mv('1. e4 c5 2. Nf3 d6 3. d4', 'What’s the main move?', 'cxd4', '3...cxd4 — trade a wing pawn for a centre pawn.'),
        mv('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3', 'Play the Najdorf.', 'a6', '5...a6 is the Najdorf.'),
        mv('1. e4 c5 2. c3', 'Hit e4 immediately.', ['Nf6', 'd5'], '2...Nf6 and 2...d5 are both good versus the Alapin.'),
        ch('idea', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4', 'What does Black gain from the exchange on d4?', ['An extra central pawn and the half-open c-file', 'A lead in development', 'The bishop pair', 'A material advantage'], 0, 'Black traded a c-pawn for White’s d-pawn: 2 central pawns vs 1.'),
        ch('plan', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7', 'What is Black’s plan?', ['...b5–b4 queenside attack', '...h5–h4 kingside storm', 'Trade queens immediately', '...Kh8 and wait'], 0, 'With opposite castling, Black storms the queenside.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'sic-i1',
          title: 'The Dragon',
          intro: 'Black fianchettoes the bishop on g7 — a fire-breathing dragon on the long diagonal.',
          line: `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 {The Dragon.} 6. Be3 Bg7 {The dragon bishop. [[g7b2]]} 7. f3 O-O
          8. Qd2 Nc6 9. Bc4 {The Yugoslav Attack.} Bd7 10. O-O-O Rc8 {The rook on the half-open c-file.} 11. Bb3 Ne5 {Heading for c4.} 12. Kb1 Nc4 {Trade a key attacker.}`,
          summary: 'Dragon: ...g6, ...Bg7, ...Nc6, ...Bd7, ...Rc8, ...Ne5–c4. Exchange sacrifices on c3 are typical.',
        },
        {
          id: 'sic-i2',
          title: 'Grand Prix Attack (2.Nc3 + f4)',
          intro: 'A popular club weapon: White plays f4 and attacks on the kingside. Stay calm and counter in the centre.',
          line: `1. e4 c5 2. Nc3 Nc6 3. f4 {The Grand Prix.} g6 4. Nf3 Bg7 5. Bc4 e6 {Blunts the c4-bishop.} 6. f5 {A pawn sacrifice to open lines.} Nge7
          7. fxe6 dxe6 8. d3 O-O {Black is solid and well developed.}`,
          summary: 'Versus the Grand Prix: ...g6, ...Bg7, ...e6 and ...Nge7 keeps the kingside safe.',
        },
        {
          id: 'sic-i3',
          title: 'vs 4.Qxd4 (Chekhover)',
          intro: 'White recaptures with the queen. Gain time with ...Nc6 and develop.',
          line: `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Qxd4 {Early queen.} Nc6 {With tempo.} 5. Bb5 Bd7 6. Bxc6 Bxc6 7. Nc3 Nf6 8. Bg5 e6 9. O-O-O Be7 {Solid; the c6-bishop is strong.}`,
          summary: 'Versus 4.Qxd4, ...Nc6 and ...Bd7 gain time and the bishop pair.',
        },
        {
          id: 'sic-i4',
          title: 'Closed with 3.Nf3 d6 4.Bc4',
          intro: 'A common club line. Keep the bishop at bay with ...e6 and ...a6.',
          line: `1. e4 c5 2. Nc3 Nc6 3. Nf3 d6 4. Bc4 e6 {The bishop bites on granite.} 5. O-O Nf6 6. d3 Be7 7. a3 O-O 8. Ba2 a6 {Next ...b5 and ...Bb7.}`,
          summary: 'Versus Bc4 setups, ...e6 + ...a6 + ...b5 gives a comfortable Scheveningen structure.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3', 'Play the Dragon.', 'g6', '5...g6 is the Dragon.'),
        mv('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O', 'Put the rook on the c-file.', 'Rc8', '10...Rc8 is typical.'),
        ch('idea', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O Rc8 11. Bb3 Ne5', 'Where is the e5-knight heading?', ['c4, to trade the Be3 or Bb3 and open lines', 'g4, to trade the bishop', 'd3+, forking', 'f3, sacrificing'], 0, '...Nc4 removes a key attacker.'),
        ch('mistake', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 O-O 8. Qd2 Nc6 9. Bc4 Bd7 10. O-O-O', 'In the Yugoslav Attack, what is White’s main attacking idea?', ['h4–h5, Bh6 to trade the Dragon bishop', 'Qd2–a5', 'Nb5–a7', 'Castle kingside'], 0, 'Open the h-file and exchange Black’s best defender.'),
        mv('1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4', 'Blunt the bishop.', 'e6', '5...e6 neutralises Bc4.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'sic-a1',
          title: 'Najdorf: 6.Bg5 main line',
          intro: 'One of the sharpest main lines in chess. Black must know the ...e6, ...Be7, ...Qc7, ...Nbd7 setup.',
          line: `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 e6 7. f4 Be7 8. Qf3 Qc7 9. O-O-O Nbd7
          10. g4 b5 {The race begins.} 11. Bxf6 Nxf6 12. g5 Nd7 13. f5 {White breaks open the kingside; Black plays ...Nc5 and ...b4.}`,
          summary: '6.Bg5 lines are pure race. Know your setup and counter with ...b5–b4 and ...Nc5.',
        },
        {
          id: 'sic-a2',
          title: 'Moscow Variation (3.Bb5+)',
          intro: 'Against 2...d6, many players avoid theory with 3.Bb5+. Trade bishops and play for the centre.',
          line: `1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Qxd7 5. O-O Nc6 6. c3 Nf6 7. Re1 e6 8. d4 cxd4 9. cxd4 d5 {Strike in the centre.} 10. e5 Ne4 {The knight is strong on e4.}`,
          summary: 'Against 3.Bb5+: ...Bd7, Qxd7, ...Nc6, ...Nf6, ...e6 and ...d5.',
        },
        {
          id: 'sic-a3',
          title: 'vs 2.Nf3 d6 3.Bc4',
          intro: 'White develops the bishop to c4 instead of playing d4. Hit back in the centre.',
          line: `1. e4 c5 2. Nf3 d6 3. Bc4 Nf6 4. d3 e6 5. O-O Be7 6. c3 O-O 7. Bb3 Nc6 8. Re1 b5 {Queenside space; ...Bb7 next.}`,
          summary: 'Against 3.Bc4, ...Nf6, ...e6 and ...b5 give Black a solid, active game.',
        },
        {
          id: 'sic-a4',
          title: 'vs the Morra with 3.Qxd4',
          intro: 'White recaptures with the queen instead of gambiting. Gain time on it.',
          line: `1. e4 c5 2. d4 cxd4 3. Qxd4 Nc6 {With tempo.} 4. Qd1 Nf6 5. Nc3 e6 6. Nf3 Bb4 7. Bd3 d5 {Pressure on e4.}`,
          summary: 'After 3.Qxd4 Nc6 Black is a tempo up on a normal position.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5', 'Main line response.', 'e6', '6...e6 is the classical reply.'),
        mv('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 e6 7. f4 Be7 8. Qf3', 'Develop the queen.', 'Qc7', '8...Qc7 is standard.'),
        mv('1. e4 c5 2. Nf3 d6 3. Bb5+', 'Block the check.', ['Bd7', 'Nd7', 'Nc6'], 'All three are played; 3...Bd7 is the simplest.'),
        mv('1. e4 c5 2. Nf3 d6 3. Bb5+ Bd7 4. Bxd7+ Qxd7 5. O-O Nc6 6. c3 Nf6 7. Re1 e6 8. d4 cxd4 9. cxd4', 'Strike in the centre.', 'd5', '9...d5 equalises.'),
        ch('evaluate', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 e6 7. f4 Be7 8. Qf3 Qc7 9. O-O-O Nbd7 10. g4 b5', 'Evaluate.', ['Unbalanced and roughly equal — a race', 'White is winning', 'Black is winning', 'Totally quiet'], 0, 'Double-edged: both sides attack.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'sic-p1',
          title: 'Najdorf: English Attack deep dive',
          intro: 'The pawn storm g4–g5 versus Black’s ...b5–b4 race. A famous line includes a knight sacrifice on d4.',
          line: `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7
          11. g4 b5 12. g5 b4 {Kick the knight.} 13. Ne2 Ne8 14. f4 a5 {Black’s pawns roll too.} 15. f5 a4 {Counter-attack the b3-knight.}
          16. Nbd4 {A famous piece sacrifice.} exd4 17. Nxd4 {White gets central control and attack for the piece.}`,
          summary: 'The English Attack is a pure race. Speed matters more than material.',
        },
        {
          id: 'sic-p2',
          title: 'The Sveshnikov',
          intro: 'Black plays ...e5 early, accepting a hole on d5 for dynamic piece play and the bishop pair.',
          line: `1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 {The Sveshnikov.} 6. Ndb5 d6 7. Bg5 a6 8. Na3 b5
          9. Bxf6 gxf6 {Damaged structure but the bishop pair.} 10. Nd5 f5 {Hit the centre.} 11. Bd3 Be6 12. O-O Bxd5 13. exd5 Ne7`,
          summary: 'Sveshnikov: d5 hole for dynamic play. ...f5 is the lifeblood of Black’s position.',
        },
        {
          id: 'sic-p3',
          title: 'vs 2.c4 (Staunton–Cochrane)',
          intro: 'White grabs d5 with c4. Fianchetto and play on the dark squares.',
          line: `1. e4 c5 2. c4 Nc6 3. Nc3 g6 4. g3 Bg7 5. Bg2 d6 6. Nge2 e6 7. O-O Nge7 8. d3 O-O {...a6, ...Rb8 and ...b5 next.}`,
          summary: 'Against 2.c4, a Botvinnik-style fianchetto setup and queenside expansion work well.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3', 'Play the Sveshnikov.', 'e5', '5...e5.'),
        mv('1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 6. Ndb5 d6 7. Bg5 a6 8. Na3 b5 9. Bxf6 gxf6 10. Nd5', 'Black’s key break.', 'f5', '10...f5!'),
        mv('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 11. g4', 'Start the queenside attack.', 'b5', '11...b5.'),
        ch('idea', '1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5', 'What is the main drawback of ...e5 in the Sveshnikov?', ['A hole on d5 and a backward d-pawn', 'Losing a pawn', 'Losing castling rights', 'Trapping the f8-bishop forever'], 0, 'The d5 square can’t be covered by pawns anymore.'),
        ch('plan', '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 11. g4 b5 12. g5 b4 13. Ne2 Ne8 14. f4 a5 15. f5 a4', 'What does ...a4 achieve?', ['Attacks the b3-knight, speeding up Black’s attack', 'Prepares ...Ra5', 'Defends b4', 'Waits'], 0, 'With tempo on the knight Black gains time for the attack.'),
      ],
    },
  ],
};

export default sicilian;
