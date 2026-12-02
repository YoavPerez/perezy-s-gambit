import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsEnglund: Opening = {
  id: 'vs-englund',
  name: 'Beating the Englund Gambit',
  side: 'white',
  group: '1.d4 openings',
  eco: 'A40',
  moves: '1. d4 e5',
  difficulty: 1,
  summary:
    'The Englund (1.d4 e5) is a trappy gambit you meet a lot online. Take the pawn, keep it with Nf3 and Bf4 or Qd5, and never walk into the ...Qb4+ / ...Qxb2 / ...Qc1# trick.',
  ideas: [
    'Take on e5 and defend the pawn with Nf3, then Bf4 or Qd5',
    'After ...Qb4+ Bd2 Qxb2, play Nc3! — never Bc3?? Bb4! with ...Qc1#',
    'Rb1 and Nd5 turn Black’s greedy queen into a target',
    'Black has nothing for the pawn if you just develop',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'egd-b1',
          title: 'The famous trap — and the refutation',
          intro: 'Black’s whole idea is ...Qb4+ and ...Qxb2. Learn the one move that refutes it: Nc3!',
          line: `1. d4 e5 {The Englund Gambit.} 2. dxe5 {Take it.} Nc6 3. Nf3 {Defend e5.} Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 {Black grabs b2 and threatens the a1-rook.}
          6. Nc3! {Not 6.Bc3?? Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#.} Bb4 7. Rb1 Qa3 8. Nd5 {Hitting b4 and c7.} Ba5 9. Rb3 Qc5 10. e4 {Huge lead in development and an extra pawn.}`,
          summary: 'After ...Qb4+ Bd2 Qxb2: Nc3! Rb1 and Nd5. Never Bc3??.',
        },
        {
          id: 'egd-b2',
          title: 'The simple 4.Qd5',
          intro: 'A safe alternative: defend e5 with the queen and avoid all tricks.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Qd5 {Holds e5 and stops ...Qb4+ tricks.} f6 5. exf6 Nxf6 6. Qb3 {The queen retreats; you are a pawn up.} d5 7. Bg5 Be6? 8. Qxb7! {Grab the b-pawn: after ...Qb4+ the queens come off and White is two pawns up.} Qb4+ 9. Qxb4 {Trade queens: with no queens, Black has no attack to make up for the pawns.} Nxb4 10. Na3 {Defend c2 and keep both extra pawns.}`,
          summary: '4.Qd5 keeps the extra pawn without any risk, and Qxb7 punishes ...Be6.',
        },
        {
          id: 'egd-b3',
          title: '3...d6: returning the pawn',
          intro: 'Black gives up the pawn idea and develops. Take on d6 and keep a lead.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 d6 4. exd6 Bxd6 5. Nc3 Nf6 6. Bg5 {Pin.} Be6 7. e3 h6 8. Bh4 {Healthy extra pawn.}`,
          summary: 'Against ...d6, exd6 and normal development keep the pawn.',
        },
        {
          id: 'egd-b4',
          title: 'Hartlaub–Charlick (2...d6)',
          intro: 'Black offers a second pawn for development. Take one and develop calmly.',
          line: `1. d4 e5 2. dxe5 d6 3. exd6 Bxd6 4. Nf3 Nf6 5. Bg5 Nc6 6. Nc3 Bf5 7. e3 O-O 8. Bd3 {Trade off Black's active f5-bishop and stay a clean pawn up.}`,
          summary: 'Versus 2...d6, exd6 and quiet development leave White a pawn up.',
        },
      ],
      quiz: [
        mv('1. d4 e5', 'Accept the gambit.', 'dxe5', '2.dxe5.'),
        mv('1. d4 e5 2. dxe5 Nc6', 'Defend e5 with a developing move.', 'Nf3', '3.Nf3.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7', 'Defend e5 again.', ['Bf4', 'Qd5', 'Nc3'], '4.Bf4 (or 4.Qd5/4.Nc3).'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2', 'Find the refutation.', 'Nc3', '6.Nc3! defends and develops.'),
        ch('mistake', '1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2', 'Why is 6.Bc3?? a blunder?', ['6...Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#', 'It hangs the e5 pawn', 'It allows ...Qxa1 only', 'It is illegal'], 0, 'The famous Englund mate on c1.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'egd-i1',
          title: 'Soller Gambit (2...f6)',
          intro: 'Black tries to open the f-file. Take and develop.',
          line: `1. d4 e5 2. dxe5 f6 3. exf6 Nxf6 4. Nf3 d5 5. Bg5 c6 6. e3 Bd6 7. c4 {Pressure on d5 with an extra pawn.}`,
          summary: 'Against 2...f6, exf6 and c4 hit Black’s centre.',
        },
        {
          id: 'egd-i2',
          title: '3...Bc5',
          intro: 'Black develops the bishop to c5 aiming at f2. Play e3 and castle.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Bc5 4. e3 {Blunt the bishop.} Nge7 5. Bd3 O-O 6. O-O d5 7. exd6 {En passant.} Qxd6 8. Nbd2 {Pawn up and solid.}`,
          summary: 'Versus 3...Bc5, e3, Bd3 and O-O.',
        },
        {
          id: 'egd-i3',
          title: '3...Nge7',
          intro: 'Black aims ...Ng6 to win back e5. Trade the dark bishops and jump to d5.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Nge7 4. Nc3 Ng6 5. Bg5 Be7 6. Bxe7 Qxe7 7. Nd5 Qd8 8. e4 {Space and an extra pawn.}`,
          summary: 'Against ...Nge7–g6, Bg5 trades Black’s defender and Nd5 centralises.',
        },
        {
          id: 'egd-i4',
          title: 'Zilbermints (3...g5)',
          intro: 'A wild second gambit. Just take it.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 g5 4. Bxg5 Be7 5. Bxe7 Ngxe7 6. Nc3 {Two pawns up.}`,
          summary: 'Versus 3...g5, Bxg5 and simple development.',
        },
      ],
      quiz: [
        mv('1. d4 e5 2. dxe5 f6', 'Take again.', 'exf6', '3.exf6.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Bc5', 'Blunt the bishop.', 'e3', '4.e3.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Bc5 4. e3 Nge7 5. Bd3 O-O 6. O-O d5', 'Capture en passant.', 'exd6', '7.exd6 e.p.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 g5', 'Grab the second pawn.', ['Bxg5', 'Nxg5'], '4.Bxg5.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Nge7 4. Nc3 Ng6', 'Pin and trade the defender.', 'Bg5', '5.Bg5.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'egd-a1',
          title: '4.Nc3: return the pawn for development',
          intro: 'A practical approach: let Black regain e5, but get a big lead in development.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Nxe5 Qxe5 6. e4 {Black’s queen is exposed.} Bb4 7. Bd2 Nf6 8. Bd3 O-O 9. O-O`,
          summary: '4.Nc3 gives back the pawn for time; Black’s queen gets chased.',
        },
        {
          id: 'egd-a2',
          title: '5.Qd2 instead of Bd2',
          intro: 'Another way to meet ...Qb4+: block with the queen and develop fast.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 {Block the check with the bishop. (5.Qd2? Qxb2 just wins the a1-rook.)} Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Rb3 {Instead of 8.Nd5, the rook chases the queen and guards the third rank.} Qa5 9. e4 {Huge lead in development: Bd3, O-O and a3 come next, and Black's queen is far away.}`,
          summary: 'Block ...Qb4+ with Bd2, never Qd2 (that drops the a1-rook). Then Nc3, Rb1 and Rb3 chase the queen.',
        },
        {
          id: 'egd-a3',
          title: '4...f6 (vs Bf4)',
          intro: 'Black undermines e5 with ...f6. Take and develop.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 f6 5. exf6 Nxf6 6. Nc3 d5 7. e3 Bg4 8. Nxd5! {The d5-pawn was only defended by the f6-knight, which is pinned against nothing: take it!} Nxd5 9. Qxd5 {Recapture with the queen, now two pawns up, and eye b7.} Qb4+ 10. Nd2 {Block the check. White is two pawns up.}`,
          summary: 'Versus ...f6, exf6 and solid development; Nxd5 wins a second pawn when d5 is loose.',
        },
        {
          id: 'egd-a4',
          title: '4.Nc3 Qb4 trap attempt',
          intro: 'Black tries the b2 trick against Nc3. Bd2 and Rb1 win time.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Qb4 5. Bd2 Qxb2 6. Rb1 Qa3 7. Nd5 {Threatening Nxc7+ and Rb3.}`,
          summary: 'Greedy ...Qxb2 always gives White a huge lead in development.',
        },
      ],
      quiz: [
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5', 'Trade knights.', 'Nxe5', '5.Nxe5.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Nxe5 5. Nxe5 Qxe5', 'Gain time on the queen.', 'e4', '6.e4.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+', 'Block the check.', ['Bd2', 'Qd2'], '5.Bd2 or 5.Qd2.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Nc3 Qb4 5. Bd2 Qxb2', 'Attack the queen.', 'Rb1', '6.Rb1.'),
        ch('evaluate', '1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3', 'Who is better?', ['White — development and Black’s queen is in danger', 'Black — two pawns up', 'Equal', 'Black is winning the a1-rook by force'], 0, 'White is clearly better.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'egd-p1',
          title: 'Main line to the endgame',
          intro: 'Continue the main refutation into a pawn-up endgame.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Nd5 Ba5 9. Rb3 Qc5 10. Bxa5 Qxa5+ 11. Qd2 Qxd2+ 12. Nxd2 {An extra pawn and active pieces.}`,
          summary: 'The main line trades into a comfortable extra-pawn endgame.',
        },
        {
          id: 'egd-p2',
          title: '3...Bc5 4.e3 d6',
          intro: 'Black gives up the pawn for development.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Bc5 4. e3 d6 5. exd6 Bxd6 6. Nc3 Nf6 7. Bd3 O-O 8. O-O`,
          summary: 'Simple development keeps the extra pawn.',
        },
        {
          id: 'egd-p3',
          title: '4.Bg5',
          intro: 'Hit the queen immediately.',
          line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bg5 f6 5. exf6 Nxf6 6. Nc3 d5 7. e3 {Pawn up, solid.}`,
          summary: '4.Bg5 gains time and keeps the pawn.',
        },
      ],
      quiz: [
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3', 'Jump into the centre.', ['Nd5', 'Rb3'], '8.Nd5.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4', 'Hit the queen.', 'Rb1', '7.Rb1.'),
        mv('1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7', 'Hit the queen with a bishop.', ['Bg5', 'Bf4', 'Qd5'], '4.Bg5.'),
        ch('idea', '1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Nd5', 'What does Nd5 threaten?', ['Nxc7+ and attacks the b4-bishop', 'Mate on f7', 'Nf6+', 'Nothing'], 0, 'c7 and b4 are both hit.'),
        ch('plan', '1. d4 e5 2. dxe5 Nc6 3. Nf3 d6 4. exd6 Bxd6', 'What is White’s plan?', ['Develop normally and keep the extra pawn', 'Return the pawn immediately', 'Play g4–g5', 'Castle long and attack'], 0, 'No need for heroics — develop.'),
      ],
    },
  ],
};

export default vsEnglund;
