import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const P = '1. e4 e5 2. Nf3 Nc6 3. c3';

const ponziani: Opening = {
  id: 'ponziani',
  name: 'Ponziani Opening',
  side: 'white',
  group: '1.e4 openings',
  eco: 'C44',
  moves: P,
  difficulty: 2,
  summary:
    'An old, underrated system: 3.c3 prepares d4 for a big pawn centre and lets the queen jump to a4 to pin the c6-knight. Little theory, lots of traps for unprepared opponents.',
  ideas: [
    'c3 prepares d4: the goal is two pawns side by side on e4 and d4',
    'Qa4 pins the c6-knight, so the e5-pawn can suddenly be taken',
    'Against ...Nf6 and ...Nxe4, develop with tempo (Bd3) and win the pawn back on e5',
    'If Black takes on d4, recapture with the c-pawn to keep the full centre',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'pon-b1',
          title: '3...Nf6 4.d4 Nxe4 5.Bd3',
          intro: 'Black’s most direct reply grabs e4. Develop with tempo, take e5 back and chase the knight.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {The Ponziani. c3 prepares d4 for a big centre and opens the d1–a4 diagonal for the queen. [[d2d4]]} Nf6 {Black hits e4 at once.}
          4. d4 {Carry on with the plan. If Black takes e4, White opens lines and wins the pawn back.} Nxe4 5. Bd3 {Develop with a threat: the bishop attacks the e4-knight. [[d3e4]]} d5 {Black holds the knight with a pawn.}
          6. Nxe5 {Take back the pawn: material is level again.} Nxe5 7. dxe5 {Recapture toward the centre. The e5-pawn takes d6 and f6 away from Black’s pieces. ((e5))} Bc5
          8. O-O {King to safety first; the e4-knight can be chased later with Nd2 and f3.} O-O 9. Nd2 {Challenge Black’s best piece, the knight on e4.} f5 {Black props the knight up with a pawn.}
          10. Nf3 {The knight goes to f3, eyeing d4 and g5. White keeps the space-gaining e5-pawn.}`,
          summary: 'After 4...Nxe4, 5.Bd3! develops with tempo; Nxe5 and dxe5 win back the pawn with a pleasant game.',
        },
        {
          id: 'pon-b2',
          title: '3...d5 4.Qa4: the pin',
          intro: 'Black strikes back in the centre. The queen jumps to a4 and pins the c6-knight, so e5 is suddenly weak.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4 and freeing the queen’s path to a4.} d5 {The most critical answer.}
          4. Qa4 {The point of 3.c3: the queen pins the c6-knight, so if Black takes on e4, Nxe5 is possible. [[a4c6]]} f6 {Black props up e5 with a pawn.}
          5. d3 {Solid: e4 is now protected by a pawn, so ...dxe4 no longer opens the d-file.} Ne7 {Heading for g6 or c6.} 6. Nbd2 {Develop and add another defender to e4.} a6
          7. Be2 {Simple development; next comes castling. Black’s ...f6 has weakened the a2–g8 diagonal and the e6-square.} Be6 8. O-O {King safe, pieces developed. White can later break with d4 or b4.}`,
          summary: 'Qa4 pins the c6-knight. After ...f6, play calmly: d3, Nbd2, Be2 and castle.',
        },
        {
          id: 'pon-b3',
          title: '3...d6: the big centre',
          intro: 'If Black just defends e5, White gets exactly what the Ponziani wants: pawns on e4 and d4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} d6 {Passive: Black holds e5 but blocks the f8-bishop.}
          4. d4 {The ideal centre. ((d4)) ((e4))} Nf6 5. Bd3 {Protect e4 with a developing move.} g6 {The bishop goes to g7, where it presses on d4.}
          6. O-O {King to safety.} Bg7 7. h3 {Stop ...Bg4 pinning the f3-knight to the queen.} O-O 8. Re1 {The rook backs up e4. White has more space and an easy plan: Nbd2, Bc2 and maybe d5.}`,
          summary: 'Against ...d6, take the centre with d4, then Bd3, O-O, h3 and Re1.',
        },
        {
          id: 'pon-b4',
          title: '3...Bc5?! 4.d4',
          intro: 'A natural developing move, but here the bishop just gets kicked by d4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Bc5 {Develops, but c3–d4 is coming anyway.}
          4. d4 {With tempo: the pawn hits the bishop. [[d4c5]]} exd4 5. cxd4 {Recapture with the c-pawn to keep two pawns in the centre.} Bb4+
          6. Nc3 {Block the check and develop. White doesn’t mind the pin.} d5 {Black hits the centre.} 7. exd5 {Open the e-file toward Black’s uncastled king.} Qxd5
          8. Be2 {Get ready to castle; the c3-knight is pinned, so don’t rush with it.} Qa5 9. O-O {Now the pin isn’t dangerous: the c3-knight is just defended.} Nf6
          10. a3 {Ask the bishop: take on c3 and give White the bishop pair and a strong centre, or retreat.}`,
          summary: 'Versus ...Bc5, d4! gains time. Keep the centre with cxd4 and castle before untangling the pin.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6', 'Play the Ponziani.', 'c3', '3.c3 prepares d4 and frees the queen’s path to a4.'),
        mv(`${P} Nf6 4. d4 Nxe4`, 'Develop with a threat.', 'Bd3', '5.Bd3 attacks the e4-knight.'),
        mv(`${P} d5`, 'Pin the c6-knight.', 'Qa4', '4.Qa4 pins the knight, so e5 becomes weak.'),
        mv(`${P} Bc5`, 'Gain time against the bishop.', 'd4', '4.d4 kicks the bishop and builds the centre.'),
        mv(`${P} Nf6 4. d4 Nxe4 5. Bd3 d5 6. Nxe5 Nxe5`, 'Recapture.', 'dxe5', '7.dxe5 gains space and takes f6 and d6 from Black’s pieces.'),
        ch('idea', P, 'What is the main idea of 3.c3?', ['To prepare d4 for a big centre', 'To stop ...Nb4', 'To fianchetto the queen’s bishop', 'To prepare castling queenside'], 0, 'c3 supports d4, so White can recapture on d4 with a pawn.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'pon-i1',
          title: '3...Nf6 4.d4 exd4 5.e5',
          intro: 'Black takes on d4 instead of e4. Kick the knight first, then recapture with the c-pawn.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Nf6 4. d4 {Into the centre.} exd4 {Black takes the pawn.}
          5. e5 {Kick the knight before recapturing, gaining space. [[e5f6]]} Nd5 6. cxd4 {Now White has the e5/d4 pawn chain.} Bb4+
          7. Bd2 {Block the check with a developing move.} d6 {Black attacks the e5-pawn.} 8. Bb5 {Pin the c6-knight: it can’t join the attack on e5 or d4.} O-O
          9. O-O {King to safety; the e5-pawn is defended by d4 and the f3-knight.} Bxd2 10. Nbxd2 {Recapture with the knight, heading for e4 or c4. White keeps more space.}`,
          summary: 'After 4...exd4, 5.e5! Nd5 6.cxd4 gives White a big centre; Bd2, Bb5 and O-O complete development.',
        },
        {
          id: 'pon-i2',
          title: '3...f5: take it!',
          intro: 'A sharp counter-attack on e4. Take the pawn and hit back in the centre while Black’s queen goes pawn-hunting.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} f5 {Black hits e4 at once, gambit-style.}
          4. exf5 {Take it: Black’s e5-pawn becomes loose and the f7-pawn is gone from the king.} Qf6 {Black wants the pawn back.}
          5. d4 {Hit the centre while the queen is busy.} e4 6. Nfd2 {The knight steps back but keeps an eye on e4.} Qxf5 {Black has the pawn back.}
          7. f3 {Break up the e4-pawn before Black can support it.} d5 8. Be2 {Develop and prepare to castle; White will open the f-file toward Black’s king.} Nf6 9. O-O {King safe, f-file opening. White is better developed.}`,
          summary: 'Against 3...f5, 4.exf5! and d4, Nfd2, f3: open the centre against Black’s loosened king.',
        },
        {
          id: 'pon-i3',
          title: '3...d5 4.Qa4 Nf6 5.Nxe5',
          intro: 'If Black develops and ignores the pin, the e5-pawn simply falls.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4 and Qa4.} d5 4. Qa4 {Pin the c6-knight. [[a4c6]]} Nf6 {Black develops and lets e5 go.}
          5. Nxe5 {Take the pawn: the pinned c6-knight can’t recapture.} Bd6 {Black hits the knight.} 6. Nxc6 {Trade before the knight is kicked.} bxc6 {Black’s pawns are split.}
          7. d3 {Protect e4 so the pawn up stays.} O-O 8. Be2 {Develop and get ready to castle.} Re8 9. Bg5 {Pin the f6-knight, a key defender of d5.} Rb8
          10. Qc2 {The queen leaves a4, covers e4 and b2, and White can castle next. A pawn up, with Black’s queenside pawns weak.}`,
          summary: 'After 4...Nf6, 5.Nxe5! wins a pawn thanks to the pin. Trade on c6, then d3, Be2 and Qc2.',
        },
        {
          id: 'pon-i4',
          title: '3...Be7 4.d4',
          intro: 'A modest bishop move lets White take the full centre and gain space with e5.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Be7 {Solid but passive.} 4. d4 {Take the centre.} exd4
          5. cxd4 {Recapture with the c-pawn: two pawns in the middle.} d5 {Black hits back.} 6. e5 {Gain space and take f6 away from the g8-knight. ((f6))} Bb4+
          7. Nc3 {Block the check and develop.} Nge7 {The knight has to go to e7 since f6 is covered.} 8. Be2 {Simple development.} O-O 9. O-O {King safe. White has more space; plans are a3, Bd3 and a kingside attack.}`,
          summary: 'Versus 3...Be7, d4 and cxd4 then e5 cramp Black. Castle and use the extra space.',
        },
      ],
      quiz: [
        mv(`${P} Nf6 4. d4 exd4`, 'Gain space with tempo.', 'e5', '5.e5 kicks the knight before recapturing on d4.'),
        mv(`${P} f5`, 'Take the pawn.', 'exf5', '4.exf5 loosens Black’s centre and king.'),
        mv(`${P} d5 4. Qa4 Nf6`, 'Win a pawn using the pin.', 'Nxe5', '5.Nxe5: the c6-knight is pinned and can’t recapture.'),
        mv(`${P} Be7 4. d4 exd4 5. cxd4 d5`, 'Gain space.', 'e5', '6.e5 takes f6 from the knight.'),
        mv(`${P} f5 4. exf5 Qf6 5. d4 e4 6. Nfd2 Qxf5`, 'Break up Black’s e-pawn.', 'f3', '7.f3 attacks e4 before it can be supported.'),
        ch('mistake', `${P} d5 4. Qa4 Nf6 5. Nxe5 Bd6`, 'Why is 6.Nxc6 better than waiting?', ['Otherwise ...Bxe5 or ...O-O and the knight is chased with tempo', 'It wins Black’s queen', 'It stops ...O-O forever', 'It forces mate'], 0, 'Trade the knight before Black can attack it, keeping the extra pawn.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'pon-a1',
          title: 'Punishing 3...d5 4.Qa4 dxe4?',
          intro: 'Taking on e4 looks natural, but the pin lets White win the e5-pawn and then grab e4 too.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing Qa4.} d5 4. Qa4 {The pin on c6.} dxe4?! {Natural but wrong.}
          5. Nxe5 {The pinned knight can’t defend e5. Next, the queen will take on e4. [[a4e4]]} Qd6 {Black hits the knight.} 6. Nxc6 {Trade so that e4 has no defenders left.} bxc6
          7. Qxe4+ {White is a clean pawn up and Black’s queenside is broken.} Be7 8. d4 {Take the centre and open the c1-bishop.} Nf6 9. Qf4 {Offer a queen trade: with fewer pieces, the extra pawn counts for more.} O-O
          10. Bc4 {Develop and get ready to castle. White is a healthy pawn up.}`,
          summary: 'After 4...dxe4?, 5.Nxe5! and Qxe4+ win a pawn: the pin on c6 does the work.',
        },
        {
          id: 'pon-a2',
          title: '3...Nf6 4.d4 d5 5.Bb5',
          intro: 'Black counters in the centre with ...d5. Pin the knight and gain space with e5.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Nf6 4. d4 {Into the centre.} d5 {Black strikes back.} 5. Bb5 {Pin the c6-knight, which defends e5. [[b5c6]]} exd4
          6. e5 {Gain space and kick the f6-knight.} Ne4 7. Nxd4 {Win the pawn back.} Bc5 8. Nd2 {Challenge the strong e4-knight.} Bxd4
          9. cxd4 {Recapture with the pawn: a solid centre.} O-O 10. Bxc6 {Give the bishop to break up Black’s pawns.} bxc6 11. O-O {King safe; Nxe4 is coming, and Black’s c-pawns are weak.}`,
          summary: 'Versus 4...d5, 5.Bb5! and e5 gain space; after Nxd4 and Nd2 White has the better structure.',
        },
        {
          id: 'pon-a3',
          title: '3...Nf6 4.d4 Nxe4 5.Bd3 f5',
          intro: 'Black supports the knight with ...f5. Take on e5 and open the position for White’s pieces.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Nf6 4. d4 {Into the centre; if Black takes e4, Bd3 comes with tempo.} Nxe4 5. Bd3 {Develop with a threat on the knight.} f5 {Black props up the knight.}
          6. dxe5 {Take on e5: Black can’t easily hold the knight now.} d5 7. exd6 {Take en passant, opening the e-file toward Black’s king.} Bxd6
          8. Nbd2 {Challenge the e4-knight.} Nxd2 9. Bxd2 {Recapture and develop.} Qe7+ 10. Qe2 {Block the check and offer a trade.} Qxe2+
          11. Kxe2 {With queens off, Black’s weakened e6-square and loose f5-pawn give White a small but lasting edge.}`,
          summary: 'Against 5...f5, 6.dxe5 d5 7.exd6 opens the centre; trade queens and play against Black’s weak e6.',
        },
        {
          id: 'pon-a4',
          title: '3...Nge7: aim for ...d5',
          intro: 'Black prepares ...d5 without allowing a pin. Develop actively and pressure e5.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Nge7 {Black wants ...d5 next.} 4. Bc4 {Active development; ...d5 now costs Black time.} d5
          5. exd5 {Take and keep the centre open.} Nxd5 6. O-O {King to safety; the rook comes to e1 next.} Be7 7. Re1 {Pressure on e5. [[e1e5]]} Bg4
          8. h3 {Ask the bishop at once: it must give up the f3-knight or retreat.} Bh5 9. d4 {Now strike in the centre: e5 is attacked by the d-pawn and the e1-rook. White has the more active game.}`,
          summary: 'Versus 3...Nge7, Bc4, exd5, O-O and Re1 put pressure on e5; h3 and d4 open the centre.',
        },
      ],
      quiz: [
        mv(`${P} d5 4. Qa4 dxe4`, 'Punish the capture.', 'Nxe5', '5.Nxe5! uses the pin on c6; Qxe4 follows.'),
        mv(`${P} Nf6 4. d4 d5`, 'Pin the defender of e5.', 'Bb5', '5.Bb5 pins the c6-knight.'),
        mv(`${P} Nf6 4. d4 Nxe4 5. Bd3 f5`, 'Open the position.', 'dxe5', '6.dxe5 hits the pawn chain; ...d5 is met by exd6 e.p.'),
        mv(`${P} Nf6 4. d4 Nxe4 5. Bd3 f5 6. dxe5 d5`, 'Take en passant.', 'exd6', '7.exd6 opens the e-file against Black’s king.'),
        mv(`${P} Nge7 4. Bc4 d5 5. exd5 Nxd5 6. O-O Be7`, 'Pressure e5.', 'Re1', '7.Re1 puts the rook on the open e-file.'),
        ch('evaluate', `${P} d5 4. Qa4 dxe4 5. Nxe5 Qd6 6. Nxc6 bxc6 7. Qxe4+`, 'What is the result of this line?', ['White is a pawn up with the better structure', 'Black is winning a piece', 'Material is equal', 'White has lost the queen'], 0, 'White has won a pawn and Black’s queenside pawns are split.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'pon-p1',
          title: '3...d5 4.Qa4 Bd7: the main line',
          intro: 'Black unpins at once and threatens ...Nd4. Take on d5 and meet ...Nd4 calmly.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing Qa4.} d5 4. Qa4 {Pin the knight.} Bd7 {Unpins and threatens ...Nd4, hitting the queen.}
          5. exd5 {Take the pawn first.} Nd4 {Counter-attack on the queen.} 6. Qd1 {Back home; the queen covers f3.} Nxf3+ 7. Qxf3 {Recapture with the queen; e5 is now attacked.} Nf6
          8. Be2 {Develop and keep d5 for now.} Bd6 9. c4 {Support the d5-pawn with the c-pawn. [[c4d5]]} c6 10. Nc3 {Develop and defend d5 again.} cxd5
          11. cxd5 {Recapture: White keeps a passed d-pawn.} O-O 12. d3 {Solid: the d5-pawn is safe and the c1-bishop can come out. White keeps the extra pawn; Black has the bishop pair and quick development in return — a balanced fight.}`,
          summary: 'In the 4...Bd7 main line: 5.exd5 Nd4 6.Qd1 Nxf3+ 7.Qxf3, then c4 and Nc3 hold the d5-pawn.',
        },
        {
          id: 'pon-p2',
          title: '3...f5 4.exf5 e4 5.Nd4',
          intro: 'Black pushes ...e4 to kick the knight. The knight jumps to the strong d4-square instead.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} f5 4. exf5 {Take the gambit pawn.} e4 {Black kicks the knight.}
          5. Nd4 {A great square: the knight hits c6 and e6. [[d4e6]]} Qe7 6. Be2 {Simple development; Black’s queen blocks the f8-bishop.} d5
          7. d3 {Challenge the e4-pawn right away.} Nxd4 8. cxd4 {Recapture toward the centre.} Bxf5 9. O-O {King to safety; now dxe4 opens lines.} Nf6
          10. Nc3 {Develop and add pressure on d5 and e4. White is better developed and Black’s king is airy.}`,
          summary: 'Against 4...e4, 5.Nd4! centralises; Be2, d3 and Nc3 attack Black’s overextended centre.',
        },
        {
          id: 'pon-p3',
          title: 'Punishing 5...Nf6',
          intro: 'After 4...Nxe4 5.Bd3, retreating the knight wastes time. Take on e5 and attack.',
          line: `1. e4 e5 2. Nf3 Nc6 3. c3 {Preparing d4.} Nf6 4. d4 {Into the centre; if Black takes e4, Bd3 comes with tempo.} Nxe4 5. Bd3 {Develop with tempo.} Nf6?! {Retreating costs time.}
          6. dxe5 {Gain space with tempo: the f6-knight is attacked again.} Ng4 7. O-O {King to safety; the e5-pawn is the target, so get the rook to e1.} d6 8. exd6 {Take and open the e-file.} Bxd6
          9. Re1+ {Check on the open file; Black can’t castle.} Be6 10. h3 {Kick the g4-knight.} Nge5 11. Nxe5 {Trade, and Black’s king is still in the centre with the e-file open.}`,
          summary: 'After 5...Nf6?!, 6.dxe5 and Re1+ exploit Black’s lost time and uncastled king.',
        },
      ],
      quiz: [
        mv(`${P} d5 4. Qa4 Bd7 5. exd5 Nd4`, 'Save the queen.', 'Qd1', '6.Qd1 keeps f3 covered.'),
        mv(`${P} d5 4. Qa4 Bd7 5. exd5 Nd4 6. Qd1 Nxf3+ 7. Qxf3 Nf6 8. Be2 Bd6`, 'Support the d5-pawn.', 'c4', '9.c4 backs up d5 with a pawn.'),
        mv(`${P} f5 4. exf5 e4`, 'Find the best square for the knight.', 'Nd4', '5.Nd4 centralises and hits c6 and e6.'),
        mv(`${P} Nf6 4. d4 Nxe4 5. Bd3 Nf6`, 'Punish the retreat.', 'dxe5', '6.dxe5 kicks the knight again.'),
        mv(`${P} Nf6 4. d4 Nxe4 5. Bd3 Nf6 6. dxe5 Ng4 7. O-O d6 8. exd6 Bxd6`, 'Use the open e-file.', 'Re1+', '9.Re1+ stops Black from castling.'),
        ch('plan', `${P} f5 4. exf5 e4 5. Nd4 Qe7 6. Be2 d5`, 'What is White’s plan here?', ['Attack the e4-pawn with d3 and develop quickly', 'Retreat the knight to b3', 'Push g4 to keep the f5-pawn at all costs', 'Trade queens immediately'], 0, 'd3 undermines e4 while White develops and castles.'),
      ],
    },
  ],
};

export default ponziani;
