import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const catalan: Opening = {
  id: 'catalan',
  name: 'Catalan Opening',
  side: 'white',
  group: '1.d4 openings',
  eco: 'E00–E09',
  moves: '1. d4 Nf6 2. c4 e6 3. g3',
  difficulty: 3,
  summary:
    'Queen’s Gambit meets fianchetto: the g2-bishop x-rays down the long diagonal to b7 and a8. A favourite of world champions for long-term pressure.',
  ideas: [
    'The Bg2 bishop is the soul of the Catalan — aim it at b7 and a8',
    'In the Open Catalan White often gives the c4-pawn back later with Qc2/Qa4',
    'Play against Black’s queenside: ...c5 and ...b6/...Bb7 are hard to arrange',
    'Typical moves: Qc2, Rd1, Bf4/Bg5, Ne5 and e4',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'cat-b1',
          title: 'Open Catalan: 4...dxc4',
          intro: 'Black takes the c4-pawn. Don’t rush: castle, then win it back with Qc2 or Qa4.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 {The Catalan fianchetto.} d5 4. Bg2 {The bishop x-rays all the way to a8. [[g2a8]]} dxc4 5. Nf3 Be7 6. O-O O-O
          7. Qc2 {Going after c4.} a6 8. Qxc4 b5 {Black gains space with tempo.} 9. Qc2 Bb7 10. Bd2 {Heading for a5 or b4-control; Rc1 follows.}`,
          summary: 'Open Catalan: castle first, then regain c4 with the queen. Black’s ...a6/...b5/...Bb7 is the main response.',
        },
        {
          id: 'cat-b2',
          title: 'Closed Catalan',
          intro: 'If Black keeps the pawn on d5, White builds slowly and prepares e4.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O c6 7. Qc2 Nbd7 8. Nbd2 {Supports the e4 break.} b6
          9. e4 {The key central break. [[e2e4]]} Bb7 10. b3 {Protects c4; Bb2 comes next.}`,
          summary: 'Closed Catalan: Qc2, Nbd2 and e4. White has more space and a comfortable game.',
        },
        {
          id: 'cat-b3',
          title: 'Quick recapture: 5.Qa4+',
          intro: 'A direct method: check on a4 and win back the c4-pawn immediately.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Qa4+ {Check — and the queen eyes c4.} Nbd7 6. Qxc4 a6 7. Qc2 c5 8. Nf3 b6 9. O-O Bb7 10. Rd1 {Pressure on the d-file.}`,
          summary: 'Qa4+ and Qxc4 is a clean way to recover the pawn; then Rd1 targets the d-file.',
        },
        {
          id: 'cat-b4',
          title: 'Closed: ...Nbd7 and ...c5',
          intro: 'Black breaks with ...c5. Take on d5 and develop.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O Nbd7 7. Qc2 c5 8. cxd5 exd5 9. Nc3 {Pressure on d5.}`,
          summary: 'Against ...c5, cxd5 and Nc3 put pressure on the isolated or hanging pawns.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6', 'Play the Catalan.', 'g3', '3.g3 prepares Bg2.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5', 'Develop the key bishop.', 'Bg2', '4.Bg2 aims at the long diagonal.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4', 'Win back the pawn with check.', ['Qa4+', 'Nf3'], '5.Qa4+ regains c4 at once; 5.Nf3 is also main line.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O c6 7. Qc2 Nbd7 8. Nbd2 b6', 'Strike in the centre.', 'e4', '9.e4 is the Closed Catalan break.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2', 'What does the g2-bishop target?', ['The long diagonal towards b7 and a8', 'The black king on g8', 'The f7 square', 'The e6 pawn'], 0, 'The Catalan bishop pressures Black’s queenside.'),
        ch('plan', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O', 'How does White usually regain c4?', ['Qc2 or Qa4 and Qxc4', 'b3 and bxc4', 'Ne5 and Nxc4 immediately always', 'White doesn’t regain it'], 0, 'Qc2 and Qxc4 is the classical method.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'cat-i1',
          title: 'Open Catalan: 5...Nc6',
          intro: 'Black develops the knight to hold c4. Qa4 pins and wins the pawn back.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Nc6 6. Qa4 {Pin the knight and hit c4.} Bb4+ 7. Bd2 Nd5 8. Bxb4 Ndxb4
          9. O-O Rb8 10. a3 Nd5 11. Qxc4 {Pawn regained; the g2-bishop is strong.}`,
          summary: 'Against ...Nc6, Qa4 pins and wins c4 back.',
        },
        {
          id: 'cat-i2',
          title: 'The Bogo-check: 4...Bb4+',
          intro: 'Black checks to disturb White’s development. Block with Bd2 and keep calm.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Bb4+ 5. Bd2 Be7 {The bishop retreats — d2 is now an odd square for White’s bishop.} 6. Nf3 O-O 7. O-O c6
          8. Qc2 b6 9. Rd1 Bb7 10. Bf4 {The bishop relocates to a better diagonal.}`,
          summary: 'After ...Bb4+ Bd2 Be7, re-route the bishop to f4 later.',
        },
        {
          id: 'cat-i3',
          title: 'Meeting ...c5',
          intro: 'Black strikes at d4 with ...c5. Recapture with the knight and keep the bishop’s diagonal open.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 c5 5. Nf3 cxd4 6. Nxd4 e5 {Gaining space with tempo.} 7. Nf3 d4 8. O-O Nc6 9. e3 {Undermine the d4 pawn.} Be7
          10. exd4 exd4 11. Bf4 {Black’s d4-pawn is a target.}`,
          summary: 'Versus ...c5 and ...e5/...d4, break with e3 and treat d4 as a target.',
        },
        {
          id: 'cat-i4',
          title: 'Open: 5...a6 6...Nc6',
          intro: 'Black defends c4 with pieces. Use e3 and Nfd2.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 a6 6. O-O Nc6 7. e3 Rb8 8. Nfd2 {Regain c4 with the knight.}`,
          summary: 'Against ...a6 + ...Nc6, e3 and Nfd2 regain the pawn.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Nc6', 'Pin and hit c4.', 'Qa4', '6.Qa4 pins the c6-knight.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Bb4+', 'Block the check.', ['Bd2', 'Nd2'], '5.Bd2 is the main move.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 c5 5. Nf3 cxd4 6. Nxd4 e5 7. Nf3 d4 8. O-O Nc6', 'Undermine the advanced pawn.', 'e3', '9.e3 attacks d4.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Nc6 6. Qa4', 'What does Qa4 do?', ['Pins the knight and attacks c4', 'Prepares Qa4–h4', 'Defends b2', 'Threatens mate'], 0, 'The queen pins c6 and goes after c4.'),
        ch('evaluate', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 c5 5. Nf3 cxd4 6. Nxd4 e5 7. Nf3 d4 8. O-O Nc6 9. e3 Be7 10. exd4 exd4 11. Bf4', 'How is the d4-pawn?', ['Isolated and a target', 'A powerful passed pawn that wins', 'Totally safe', 'Doubled'], 0, 'It’s isolated; White blockades and attacks it.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'cat-a1',
          title: 'Open Catalan: 8.a4',
          intro: 'Prevent ...b5 before regaining the pawn. Black re-routes the bishop via d7 to c6.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. a4 {Stops ...b5.} Bd7 9. Qxc4 Bc6 10. Bg5 {Pressure on f6.} a5 11. Nc3 Na6`,
          summary: 'a4 stops ...b5; Black’s bishop goes to c6 to fight the g2-bishop.',
        },
        {
          id: 'cat-a2',
          title: 'Closed Catalan: Bf4 + Rd1',
          intro: 'Against the solid ...Nbd7/...c6 setup White plays Bf4, Rd1 and Nbd2.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O Nbd7 7. Qc2 c6 8. Bf4 b6 9. Rd1 Ba6 {Hitting c4.} 10. Nbd2 c5 {Black frees the position.}`,
          summary: 'Bf4, Rd1 and Nbd2 keep everything protected; watch for ...Ba6 and ...c5.',
        },
        {
          id: 'cat-a3',
          title: 'Open: 5...Bb4+',
          intro: 'Black checks first. Bd2, then Qc2 and a4.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Bb4+ 6. Bd2 a5 7. Qc2 Bxd2+ 8. Qxd2 c6 9. a4 b5 10. axb5 cxb5 11. Qg5`,
          summary: 'After 5...Bb4+, Qc2 and a4 undermine Black’s queenside.',
        },
        {
          id: 'cat-a4',
          title: 'Bogo-Catalan: 4...Qe7',
          intro: 'Black keeps the bishop with ...Qe7. Develop and castle.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 Bb4+ 4. Bd2 Qe7 5. Bg2 Bxd2+ 6. Qxd2 d5 7. Nf3 O-O 8. O-O Nbd7 9. Qc2`,
          summary: 'Bogo-Catalan: White keeps the long-diagonal pressure.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6', 'Prevent ...b5.', 'a4', '8.a4 stops ...b5.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. a4 Bd7', 'Regain the pawn.', 'Qxc4', '9.Qxc4.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. a4 Bd7 9. Qxc4 Bc6', 'Why ...Bd7–c6?', ['To challenge the strong g2-bishop', 'To attack a4', 'To defend e6', 'To prepare ...Bxf3 only'], 0, 'The c6-bishop neutralises the Catalan bishop.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O Nbd7 7. Qc2 c6', 'Develop the dark bishop actively.', 'Bf4', '8.Bf4 is a key Catalan move.'),
        ch('plan', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O Nbd7 7. Qc2 c6 8. Bf4 b6 9. Rd1', 'What freeing break does Black want?', ['...c5 (or ...e5)', '...g5', '...h5', '...a5–a4'], 0, '...c5 or ...e5 free Black’s position.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'cat-p1',
          title: 'Open Catalan main line: 10...Be4',
          intro: 'The main line: Black’s bishop attacks the queen and White re-routes it to c1.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7 10. Bd2 Be4 {Hits the queen.} 11. Qc1 {The queen eyes c7 and h6; Ba5 may follow.} Bb7`,
          summary: 'Main line: 10.Bd2 Be4 11.Qc1. White pressures the queenside with Ba5 and Rd1.',
        },
        {
          id: 'cat-p2',
          title: 'Open Catalan: 5...c5 6.O-O Nc6 7.Qa4',
          intro: 'A tactical line: after the pin on c6, a forced sequence leaves White’s queen against Black’s rook and bishop.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 c5 6. O-O Nc6 7. Qa4 {Pin!} cxd4 8. Nxd4 Qxd4 9. Bxc6+ Bd7 10. Rd1 Qxd1+ 11. Qxd1 Bxc6 12. Nc3 {White’s queen against Black’s rook and bishop — a rich imbalance. Black also keeps the c4-pawn, so White must regain it.}`,
          summary: 'Know the Qa4 pin tactics in the 5...c5 line — the resulting imbalance favours the better-prepared side.',
        },
        {
          id: 'cat-p3',
          title: 'Closed: Rd1 + e4',
          intro: 'The classical Closed Catalan plan.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O c6 7. Qc2 b6 8. Rd1 Ba6 9. b3 Nbd7 10. Nc3 Rc8 11. e4`,
          summary: 'Rd1, b3, Nc3 and e4: the full Closed Catalan setup.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7', 'Main line bishop move.', 'Bd2', '10.Bd2 heads for a5.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7 10. Bd2 Be4', 'Your queen is hit.', 'Qc1', '11.Qc1 is the main line.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 c5 6. O-O Nc6', 'Pin the knight.', 'Qa4', '7.Qa4 pins c6.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7 10. Bd2', 'Where is the d2-bishop heading?', ['a5, to pressure c7 and the queenside', 'h6, to attack the king', 'e3, to defend d4', 'Nowhere — it stays to defend'], 0, 'Ba5 fixes Black’s queenside weaknesses.'),
        ch('evaluate', '1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Be7 6. O-O O-O', 'Is White worse because of the missing c-pawn?', ['No — it’s a temporary sacrifice; White regains it', 'Yes, White is a clean pawn down for good', 'White is winning a piece', 'Black is getting mated'], 0, 'The c4-pawn is very hard for Black to keep.'),
      ],
    },
  ],
};

export default catalan;
