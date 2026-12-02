import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const qgd: Opening = {
  id: 'qgd',
  name: 'Queen’s Gambit Declined',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'D30–D69',
  moves: '1. d4 d5 2. c4 e6',
  difficulty: 2,
  summary:
    'The classical fortress against 1.d4. Black keeps a pawn on d5, develops solidly and frees the game with ...c5 or ...e5 later.',
  ideas: [
    'Hold d5 with ...e6; break the pin with ...Be7',
    'Free the position with exchanges (...Ne4, ...Nd5)',
    'Freeing breaks: ...c5 and ...e5',
    'The c8-bishop goes to b7 (after ...b6) or e6',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'qgd-b1',
          title: 'Orthodox & Tartakower',
          intro: 'The main line: ...Nf6, ...Be7, ...O-O, ...h6 and ...b6 to develop the problem bishop.',
          line: `1. d4 d5 2. c4 e6 {Declined: d5 is held.} 3. Nc3 Nf6 4. Bg5 Be7 {Break the pin.} 5. e3 O-O 6. Nf3 h6 {Ask the bishop.} 7. Bh4 b6 {Tartakower: the bishop goes to b7.}
          8. cxd5 Nxd5 {Trade pieces to free the game.} 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6`,
          summary: 'QGD basics: ...Be7, ...O-O, ...h6, ...b6, then trades to free the position.',
        },
        {
          id: 'qgd-b2',
          title: 'Exchange Variation',
          intro: 'After cxd5 exd5, Black’s bishop is free. Watch out for the minority attack.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 c6 {Solid support of d5.} 6. Qc2 Be7 7. e3 Nbd7 8. Bd3 O-O 9. Nf3 Re8 10. O-O Nf8 {Knight to g6 or e6.}`,
          summary: 'Exchange QGD: ...c6, ...Be7, ...Nbd7–f8–g6. Black often plays on the kingside.',
        },
        {
          id: 'qgd-b3',
          title: 'vs the quiet 5.e3',
          intro: 'White develops modestly. Take on c4 and free your game with ...c5.',
          line: `1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. Nc3 Be7 5. e3 O-O 6. Bd3 dxc4 7. Bxc4 c5 {The freeing break.} 8. O-O a6 {Preparing ...b5 and ...Bb7.}`,
          summary: 'Versus quiet play: ...dxc4 and ...c5 equalise comfortably.',
        },
        {
          id: 'qgd-b4',
          title: 'vs the closed Catalan (3.g3)',
          intro: 'Take on c4 and expand with ...a6/...b5.',
          line: `1. d4 d5 2. c4 e6 3. g3 Nf6 4. Bg2 Be7 5. Nf3 O-O 6. O-O dxc4 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7 {The bishop neutralises the Catalan bishop.}`,
          summary: 'Against the Catalan: ...dxc4, ...a6, ...b5 and ...Bb7.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4', 'Decline the gambit classically.', 'e6', '2...e6.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5', 'Break the pin.', 'Be7', '4...Be7.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4', 'Play the Tartakower.', 'b6', '7...b6.'),
        ch('idea', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6', 'Why ...b6?', ['To develop the c8-bishop on b7', 'To attack c4', 'To prepare ...a5', 'To castle long'], 0, 'The problem bishop finds a diagonal.'),
        ch('mistake', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. cxd5 exd5 6. Nxd5', 'How does Black punish 6.Nxd5?', ['6...Nxd5! 7.Bxd8 Bb4+ and Black wins a piece', '6...Be7', '6...c6', 'It can’t be punished'], 0, 'The Elephant Trap.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'qgd-i1',
          title: 'Lasker Defence',
          intro: 'Trade pieces with ...Ne4 to relieve the cramped position.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 Ne4 {Lasker: trade pieces.} 8. Bxe7 Qxe7 9. cxd5 Nxc3 10. bxc3 exd5 11. Qb3 Rd8`,
          summary: 'Lasker: ...Ne4 trades two pairs of minor pieces. Then ...c5 or ...Be6.',
        },
        {
          id: 'qgd-i2',
          title: 'Ragozin (4...Bb4)',
          intro: 'A Nimzo-style setup: ...Bb4 pins the knight.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 5. Bg5 h6 6. Bxf6 Qxf6 7. e3 O-O 8. Rc1 dxc4 9. Bxc4 c5 10. O-O cxd4 11. Ne4 Qe7 12. exd4`,
          summary: 'Ragozin: ...Bb4, ...h6, bishop pair, ...dxc4 and ...c5.',
        },
        {
          id: 'qgd-i3',
          title: 'Vienna Variation (4...dxc4)',
          intro: 'A sharp line: take on c4 and pin the knight.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 dxc4 5. e4 Bb4 6. Bg5 c5 7. Bxc4 cxd4 8. Nxd4 Bxc3+ 9. bxc3 Qa5 {Pinning and hitting c3 and g5.}`,
          summary: 'Vienna: ...dxc4, ...Bb4, ...c5 and ...Qa5 — sharp and active.',
        },
        {
          id: 'qgd-i4',
          title: 'Semi-Tarrasch (4...c5)',
          intro: 'Strike the centre with ...c5 and recapture with the knight.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 c5 5. cxd5 Nxd5 6. e4 Nxc3 7. bxc3 cxd4 8. cxd4 Bb4+ 9. Bd2 Bxd2+ 10. Qxd2 O-O 11. Bc4 Nc6 12. O-O`,
          summary: 'Semi-Tarrasch: trade pieces and target White’s centre and hanging pawns.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4', 'Play the Lasker.', 'Ne4', '7...Ne4.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3', 'Play the Ragozin.', 'Bb4', '4...Bb4.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 5. Bg5', 'Ask the bishop.', 'h6', '5...h6.'),
        ch('idea', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 Ne4', 'What does ...Ne4 achieve?', ['Trades pieces to relieve the cramp', 'Wins a pawn', 'Traps the bishop', 'Prepares ...g5'], 0, 'Fewer pieces = more room.'),
        ch('plan', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 5. Bg5 h6 6. Bxf6 Qxf6 7. e3 O-O 8. Rc1', 'What does Black do next?', ['...dxc4 and ...c5', '...g5', '...e5 at once', '...b5'], 0, 'Open the position for the bishops.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'qgd-a1',
          title: 'Against 5.Bf4',
          intro: 'Strike with ...c5 and then pin with ...Qa5.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 O-O 6. e3 c5 7. dxc5 Bxc5 8. a3 Nc6 9. Qc2 Qa5 10. Rd1 Re8`,
          summary: '5.Bf4 QGD: ...c5, ...Bxc5, ...Nc6, ...Qa5 and ...Re8.',
        },
        {
          id: 'qgd-a2',
          title: 'Open Catalan',
          intro: 'White fianchettoes with g3. Take on c4 and try to hold it.',
          line: `1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3 dxc4 5. Bg2 a6 6. O-O Nc6 7. e3 Rb8 8. Qe2 b5`,
          summary: 'Open Catalan: ...dxc4, ...a6, ...Nc6, ...Rb8 and ...b5 holding the pawn.',
        },
        {
          id: 'qgd-a3',
          title: 'vs the Exchange with Bf4',
          intro: 'Develop the c8-bishop to f5 before ...e6 closes it in.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bf4 c6 6. e3 Bf5 {The problem bishop is out.} 7. g4 Be6 8. h3`,
          summary: 'In the Exchange, ...c6 and ...Bf5 activate the bishop; be ready for g4 ideas.',
        },
        {
          id: 'qgd-a4',
          title: 'Capablanca’s freeing manoeuvre',
          intro: 'Free the position with ...dxc4, ...Nd5 and ...e5.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. e3 Be7 6. Nf3 O-O 7. Rc1 c6 8. Bd3 dxc4 9. Bxc4 Nd5 10. Bxe7 Qxe7 11. O-O Nxc3 12. Rxc3 e5 {Freed!}`,
          summary: '...dxc4, ...Nd5 and ...e5: the classic way to free the QGD.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 O-O 6. e3', 'Strike in the centre.', 'c5', '6...c5.'),
        mv('1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3', 'Open Catalan.', 'dxc4', '4...dxc4.'),
        mv('1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3 dxc4 5. Bg2 a6 6. O-O Nc6 7. e3 Rb8 8. Qe2', 'Protect the pawn.', 'b5', '8...b5.'),
        ch('name', '1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. g3', 'Name this.', ['Catalan', 'Réti', 'Grünfeld', 'English'], 0, 'g3 + c4 + d4 is the Catalan.'),
        ch('plan', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Be7 5. Bf4 O-O 6. e3 c5 7. dxc5 Bxc5 8. a3 Nc6 9. Qc2', 'Black’s queen move?', ['...Qa5 pinning c3', '...Qb6', '...Qe7', '...Qd6'], 0, 'Pin and pressure.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'qgd-p1',
          title: 'Tartakower: Fischer–Spassky',
          intro: 'The famous 1972 game 6. Learn the hanging pawns structure.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6 12. Qa4 c5 13. Qa3 Rc8 14. Bb5 a6 15. dxc5 bxc5 16. O-O Ra7`,
          summary: 'Hanging pawns c5/d5: dynamic if mobile, weak if blockaded.',
        },
        {
          id: 'qgd-p2',
          title: 'Cambridge Springs',
          intro: 'Pin the c3-knight with ...Qa5.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. e3 c6 6. Nf3 Qa5 {Cambridge Springs.} 7. Nd2 Bb4 8. Qc2 O-O 9. Be2 e5`,
          summary: '...Qa5, ...Bb4 and ...e5. The Elephant Trap is also in this line.',
        },
        {
          id: 'qgd-p3',
          title: 'Ragozin: 5.Qa4+',
          intro: 'White checks to win time. Develop and castle.',
          line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Nf3 Bb4 5. Qa4+ Nc6 6. e3 O-O 7. Qc2 Re8 8. Bd2 Bf8`,
          summary: 'Against 5.Qa4+, ...Nc6 and ...O-O; then ...Re8 and ...e5.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. e3 c6 6. Nf3', 'Play the Cambridge Springs.', 'Qa5', '6...Qa5.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6 12. Qa4', 'Strike.', 'c5', '12...c5.'),
        ch('idea', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6 12. Qa4 c5 13. Qa3 Rc8 14. Bb5 a6 15. dxc5 bxc5', 'What structure?', ['Hanging pawns', 'IQP', 'Carlsbad', 'Stonewall'], 0, 'c5 + d5.'),
        mv('1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. cxd5 exd5 6. Nxd5', 'Spring the Elephant Trap.', 'Nxd5', '6...Nxd5! 7.Bxd8 Bb4+.'),
        ch('evaluate', '1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 5. e3 c6 6. Nf3 Qa5', 'Evaluate.', ['Equal', 'White winning', 'Black winning', 'Forced draw'], 0, 'Balanced.'),
      ],
    },
  ],
};

export default qgd;
