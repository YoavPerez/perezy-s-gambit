import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const grunfeld: Opening = {
  id: 'grunfeld',
  name: 'Grünfeld Defence',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'D70–D99',
  moves: '1. d4 Nf6 2. c4 g6 3. Nc3 d5',
  difficulty: 3,
  summary:
    'A dynamic, hypermodern defence: let White build a big centre, then blast it apart with the g7-bishop, ...c5 and ...Nc6.',
  ideas: [
    'Invite e4, then attack d4 with ...Bg7, ...c5, ...Nc6, ...Qa5 or ...Bg4',
    'The g7-bishop is the engine of Black’s counterplay',
    'Trade knights on c3 to weaken White’s pawn chain',
    'Queenside majority in the endgame often favours Black',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'gru-b1',
          title: 'Exchange Variation: 7.Nf3',
          intro: 'White takes the big centre. Trade knights, play ...Bg7 and ...c5 and hit d4.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 {The Grünfeld!} 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 {Aiming at d4 and c3. [[g7c3]]} 7. Nf3 c5 8. Be3 Qa5 {Pressure on c3.}
          9. Qd2 O-O 10. Rc1 cxd4 11. cxd4 Qxd2+ 12. Kxd2 {An endgame where Black hopes to use the queenside majority.}`,
          summary: 'Exchange Grünfeld: ...Nxc3, ...Bg7, ...c5 and ...Qa5 attack White’s centre.',
        },
        {
          id: 'gru-b2',
          title: 'Russian System: 5.Qb3',
          intro: 'White hits d5 with the queen. Take on c4, then fight back with ...Bg4 and ...Nfd7 (Smyslov).',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 Bg4 {Pressure on the f3-knight and d4.} 8. Be3 Nfd7 {Opening the g7-bishop and heading for b6.}
          9. Qb3 Nb6 10. Rd1 Nc6 11. d5 Ne5 {Excellent central knight.}`,
          summary: 'Smyslov system: ...Bg4, ...Nfd7–b6, ...Nc6 — pieces swarm White’s centre.',
        },
        {
          id: 'gru-b3',
          title: 'vs 4.Bf4',
          intro: 'White develops the bishop early. Strike with ...c5 and use the queen on a5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bf4 Bg7 5. e3 c5 {Immediate counterplay.} 6. dxc5 Qa5 7. Rc1 dxc4 8. Bxc4 O-O 9. Nf3 Qxc5 10. Bb3 Nc6 11. O-O Qa5`,
          summary: 'Versus Bf4: ...c5, ...Qa5 and ...dxc4 regain the pawn with active play.',
        },
        {
          id: 'gru-b4',
          title: 'Exchange: 5.Bd2',
          intro: 'White avoids ...Nxc3. Develop and pressure d4.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. Bd2 Bg7 6. e4 Nb6 7. Be3 O-O 8. Nf3 Bg4 9. Be2 Nc6 10. d5 Bxf3 11. gxf3 Ne5`,
          summary: 'Against 5.Bd2, ...Nb6, ...Bg4 and ...Nc6 hit d4.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3', 'Play the Grünfeld.', 'd5', '3...d5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4', 'Trade knights.', 'Nxc3', '5...Nxc3.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3', 'Attack the centre.', 'c5', '7...c5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3', 'Take the pawn.', 'dxc4', '5...dxc4.'),
        ch('idea', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7', 'What does the g7-bishop target?', ['d4 and c3', 'e4', 'h2', 'a1 only'], 0, 'The long diagonal hits d4 and c3.'),
        ch('evaluate', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3', 'What is the Grünfeld bargain?', ['White gets a big centre; Black attacks it with pieces', 'Black wins a pawn', 'White is getting mated', 'It is a closed position'], 0, 'Centre vs. piece pressure — the hypermodern idea.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'gru-i1',
          title: 'Exchange: 7.Bc4',
          intro: 'The classical Exchange with Bc4 and Ne2. Black pressures d4 with ...Nc6 and ...Bg4.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 {Pinning the defender of d4.} 11. f3 Na5 {Hitting the c4-bishop.}`,
          summary: 'Classical Exchange: ...Nc6, ...Bg4, ...Na5 — all pieces target d4 and c4.',
        },
        {
          id: 'gru-i2',
          title: 'vs 5.Bg5',
          intro: 'White pins the knight. Jump to e4 and trade off the g5-bishop.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5 Ne4 {Attacking the bishop and c3.} 6. cxd5 Nxg5 7. Nxg5 e6 {Regaining d5.} 8. Nf3 exd5 9. e3 O-O {Black has the bishop pair.}`,
          summary: 'Against 5.Bg5: ...Ne4 and ...Nxg5 win the bishop pair.',
        },
        {
          id: 'gru-i3',
          title: 'vs 4.Bg5',
          intro: 'An earlier Bg5. Same answer: ...Ne4 hitting the bishop and c3.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5 Ne4 5. Bh4 c5 {Counter-attack.} 6. cxd5 Nxc3 7. bxc3 Qxd5 8. e3 cxd4 9. Qxd4 Qxd4 10. cxd4 Nc6 {Pressure on d4 in the endgame.}`,
          summary: 'Versus 4.Bg5: ...Ne4, ...c5 and an endgame where d4 is weak.',
        },
        {
          id: 'gru-i4',
          title: 'Quiet 5.e3',
          intro: 'White develops quietly. Use ...c5 and ...Nc6.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. e3 O-O 6. Be2 c5 7. O-O cxd4 8. exd4 Nc6 9. h3 Bf5 10. Be3 dxc4 11. Bxc4 Rc8`,
          summary: 'Quiet Grünfeld: ...c5, ...cxd4 and pressure on the isolated d4-pawn.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O', 'Pin the defender of d4.', 'Bg4', '10...Bg4.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 11. f3', 'Hit the c4-bishop.', 'Na5', '11...Na5.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Bg5', 'Attack the bishop.', 'Ne4', '5...Ne4.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Bg5', 'Same idea!', 'Ne4', '4...Ne4.'),
        ch('plan', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6', 'Which white pawn is Black’s main target?', ['d4', 'e4', 'h2', 'a2'], 0, 'All Black’s pieces converge on d4.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'gru-a1',
          title: 'Exchange: 8.Rb1',
          intro: 'Modern Exchange: Rb1 protects b2 and eyes b7. Black grabs the a2-pawn.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4 Qa5+ 11. Bd2 Qxa2 {Pawn grabbed — White gets activity.} 12. O-O Bg4`,
          summary: 'Versus 8.Rb1: ...O-O, ...cxd4, ...Qa5+ and ...Qxa2. Black is a pawn up, White has the initiative.',
        },
        {
          id: 'gru-a2',
          title: 'Russian: Hungarian 7...a6',
          intro: 'A modern alternative to ...Bg4: expand on the queenside with ...a6 and ...b5.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6 8. Be2 b5 9. Qb3 c5 10. dxc5 Bb7 {Pressure on e4.}`,
          summary: 'Hungarian: ...a6, ...b5, ...c5 and ...Bb7 — fast queenside play.',
        },
        {
          id: 'gru-a3',
          title: '4.Qb3',
          intro: 'An early Qb3 without Nf3. Take on c4 and develop.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Qb3 dxc4 5. Qxc4 Bg7 6. e4 O-O 7. Be2 Nc6 8. Nf3 Bg4`,
          summary: 'Against 4.Qb3, ...dxc4, ...Nc6 and ...Bg4 pressure d4.',
        },
        {
          id: 'gru-a4',
          title: 'vs 4.g3',
          intro: 'White fianchettoes. Play ...c6 and ...Bg7.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. g3 c6 5. Bg2 Bg7 6. cxd5 cxd5 7. Nf3 O-O 8. O-O Nc6 9. Ne5 e6`,
          summary: 'Against the fianchetto, ...c6 gives a solid Slav-Grünfeld.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4', 'Check and grab.', 'Qa5+', '10...Qa5+.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4 Qa5+ 11. Bd2', 'Take the pawn.', 'Qxa2', '11...Qxa2.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6 8. Be2', 'Expand.', 'b5', '8...b5.'),
        ch('evaluate', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4 Qa5+ 11. Bd2 Qxa2 12. O-O', 'Evaluate.', ['Balanced: pawn for White’s initiative', 'Black is winning easily', 'White is winning by force', 'Dead draw'], 0, 'A classic material-vs-initiative balance.'),
        ch('idea', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 a6', 'What does 7...a6 prepare?', ['...b5 gaining time on the queen', '...a5–a4', '...Ra7', '...Nc6–a7'], 0, '...b5 kicks the c4-queen.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'gru-p1',
          title: 'Exchange: the Bxf7+ line',
          intro: 'In the 7.Bc4 Exchange, White can give the bishop on f7 for a strong centre. Know the forcing line.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 11. f3 Na5
          12. Bxf7+ Rxf7 13. fxg4 Rxf1+ 14. Kxf1 cxd4 15. cxd4 e5 {Breaking White’s centre.}`,
          summary: 'After 12.Bxf7+ Rxf7 13.fxg4 Rxf1+ 14.Kxf1, ...cxd4 and ...e5 dissolve the centre.',
        },
        {
          id: 'gru-p2',
          title: 'Russian Smyslov deep',
          intro: 'Continue the Smyslov line after d5 Ne5: trade on f3 and use the dark squares.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 Bg4 8. Be3 Nfd7 9. Qb3 Nb6 10. Rd1 Nc6 11. d5 Ne5 12. Be2 Nxf3+ 13. gxf3 Bh5 {The bishop keeps an eye on f3.}`,
          summary: 'Smyslov: after ...Nxf3+ gxf3, Black aims at White’s weakened kingside and the dark squares.',
        },
        {
          id: 'gru-p3',
          title: 'Exchange: 8.Rb1 deep',
          intro: 'Continue the 8.Rb1 line after ...Qxa2.',
          line: `1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Nf3 c5 8. Rb1 O-O 9. Be2 cxd4 10. cxd4 Qa5+ 11. Bd2 Qxa2 12. O-O Bg4 13. Bg5 h6 14. Be3 Nc6`,
          summary: 'After ...Qxa2, Black develops quickly and hits d4.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 11. f3 Na5 12. Bxf7+', 'Recapture.', 'Rxf7', '12...Rxf7.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 11. f3 Na5 12. Bxf7+ Rxf7 13. fxg4', 'Trade rooks with check.', 'Rxf1+', '13...Rxf1+.'),
        mv('1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 Bg4 8. Be3 Nfd7 9. Qb3 Nb6 10. Rd1 Nc6 11. d5', 'Centralise the knight.', 'Ne5', '11...Ne5.'),
        ch('idea', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3 dxc4 6. Qxc4 O-O 7. e4 Bg4 8. Be3 Nfd7', 'Why ...Nfd7?', ['Unblock the g7-bishop and reroute to b6', 'Defend e5', 'Prepare ...f5 only', 'Avoid Ng5'], 0, 'The bishop’s diagonal opens and the knight heads to b6 hitting the queen.'),
        ch('plan', '1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5 5. e4 Nxc3 6. bxc3 Bg7 7. Bc4 c5 8. Ne2 Nc6 9. Be3 O-O 10. O-O Bg4 11. f3 Na5 12. Bxf7+ Rxf7 13. fxg4 Rxf1+ 14. Kxf1 cxd4 15. cxd4 e5', 'What is the point of ...e5?', ['Break up White’s pawn centre', 'Win the g4-pawn', 'Trap White’s king', 'Prepare ...Rf8'], 0, '...e5 challenges d4 and opens the g7-bishop.'),
      ],
    },
  ],
};

export default grunfeld;
