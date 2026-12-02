import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const nimzoIndian: Opening = {
  id: 'nimzo-indian',
  name: 'Nimzo-Indian Defence',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'E20–E59',
  moves: '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4',
  difficulty: 3,
  summary:
    'One of the most respected defences: pin the c3-knight, fight for e4 and be ready to give the bishop pair for doubled pawns.',
  ideas: [
    'The pin on c3 stops White from playing e4 easily',
    '...Bxc3 doubles White’s pawns — then blockade them with ...c5, ...d6, ...e5',
    'Control the e4-square with ...Ne4, ...b6/...Bb7 or ...d5',
    'Against Qc2 (no doubled pawns) strike with ...c5 or ...d5',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'nim-b1',
          title: 'Rubinstein: 4.e3',
          intro: 'White’s most solid reply. Castle, strike with ...d5 and ...c5 and develop smoothly.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 {The Nimzo pin. [[b4c3]]} 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 {Hitting White’s centre from both sides.} 7. O-O dxc4 8. Bxc4 Nc6
          9. a3 Bxc3 10. bxc3 Qc7 {Aiming for ...e5.} 11. Bd3 e5 12. Qc2 Re8`,
          summary: 'Rubinstein main line: ...O-O, ...d5, ...c5, ...dxc4, ...Nc6, then ...Bxc3 and ...e5.',
        },
        {
          id: 'nim-b2',
          title: 'Classical: 4.Qc2',
          intro: 'White avoids doubled pawns with Qc2. Give the bishop pair but get quick development and pressure on e4.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 {Recapture on c3 with the queen.} O-O 5. a3 Bxc3+ 6. Qxc3 b6 {Fianchetto to control e4.} 7. Bg5 Bb7 8. f3 h6
          9. Bh4 d5 10. e3 Nbd7 11. cxd5 Nxd5 {Hitting the queen and unpinning.}`,
          summary: 'Against 4.Qc2: ...O-O, ...Bxc3, ...b6, ...Bb7 and ...d5 fight for the light squares.',
        },
        {
          id: 'nim-b3',
          title: 'Sämisch: 4.a3',
          intro: 'White immediately forces the bishop trade. Blockade the doubled pawns and attack c4.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3 c5 {Fixing the doubled pawns.} 6. e3 Nc6 7. Bd3 O-O 8. Ne2 b6 {Preparing ...Ba6 to hit c4.} 9. e4 Ne8 {Capablanca’s idea: avoid the pin and prepare ...f5.}`,
          summary: 'Sämisch: ...c5, ...Nc6, ...b6, ...Ba6 against c4. ...Ne8 dodges Bg5 pins and prepares ...f5.',
        },
        {
          id: 'nim-b4',
          title: 'vs 4.Nf3 with ...b6',
          intro: 'A Queen’s Indian–style answer. Hunt the bishop with ...g5.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Nf3 b6 5. Bg5 Bb7 6. e3 h6 7. Bh4 g5 8. Bg3 Ne4 9. Qc2 Bxc3+ 10. bxc3 d6`,
          summary: 'Against 4.Nf3/5.Bg5, ...b6, ...h6, ...g5 and ...Ne4 give active play.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. Nc3', 'Play the Nimzo-Indian.', 'Bb4', '3...Bb4 pins the knight.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3', 'Strike White’s centre again.', 'c5', '6...c5.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O 5. a3', 'Take the knight.', 'Bxc3+', '5...Bxc3+.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3', 'Fix the doubled pawns.', 'c5', '5...c5 fixes c4.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4', 'What is the main point of ...Bb4?', ['Stop e4 by pinning its defender', 'Win the c3-knight', 'Prepare ...Ba5', 'Defend the king'], 0, 'The pinned c3-knight can’t support e4.'),
        ch('evaluate', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3', 'What are the trade-offs?', ['White: bishop pair. Black: better pawn structure', 'White is winning a pawn', 'Black is a piece up', 'No imbalance at all'], 0, 'The classic Nimzo imbalance.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'nim-i1',
          title: 'Leningrad: 4.Bg5',
          intro: 'White pins back. Kick the bishop, play ...c5 and ...d6 and fight on the dark squares.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Bg5 h6 5. Bh4 c5 6. d5 d6 {Blocking the centre.} 7. e3 exd5 8. cxd5 Nbd7 9. Bb5 O-O`,
          summary: 'Versus the Leningrad: ...h6, ...c5, ...d6 and ...Nbd7 — a Benoni-like structure.',
        },
        {
          id: 'nim-i2',
          title: 'Kasparov: 4.Nf3 c5 5.g3',
          intro: 'White fianchettoes. Exchange on d4 and strike with ...d5.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Nf3 c5 5. g3 cxd4 6. Nxd4 O-O 7. Bg2 d5 8. cxd5 Nxd5 9. Qb3 Qa5 {Pinning c3 again.} 10. Bd2 Nc6`,
          summary: 'Against 4.Nf3/5.g3: ...cxd4, ...O-O, ...d5 and ...Qa5 keep the pin.',
        },
        {
          id: 'nim-i3',
          title: 'Hübner Variation',
          intro: 'A deep plan: give the bishop for the knight, then close the centre with ...d6 and ...e5.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 c5 5. Bd3 Nc6 6. Nf3 Bxc3+ 7. bxc3 d6 {Hübner setup: dark-squared pawns to blunt White’s bishop.} 8. e4 e5
          9. d5 Ne7 10. Nh4 h6 11. f4 Ng6 {Challenging the knight.}`,
          summary: 'Hübner: ...Bxc3, ...d6, ...e5 — a closed position where knights beat bishops.',
        },
        {
          id: 'nim-i4',
          title: 'Rubinstein: 5.Nge2',
          intro: 'White avoids doubled pawns. Strike with ...d5 and ...c5.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Nge2 d5 6. a3 Be7 7. cxd5 exd5 8. g3 Nbd7 {Calm development: the knight goes to b6, where it eyes c4. (8...c5?! 9.dxc5 Bxc5 10.b4 gains time.)} 9. Bg2 Nb6 {Black controls c4 and d5 with a solid position.}`,
          summary: 'Against 5.Nge2, ...d5, ...Be7 and ...Nbd7-b6 give Black a solid grip on c4 and d5.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Bg5', 'Ask the bishop.', 'h6', '4...h6.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Nf3 c5 5. g3', 'Exchange in the centre.', 'cxd4', '5...cxd4.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Nf3 c5 5. g3 cxd4 6. Nxd4 O-O 7. Bg2 d5 8. cxd5 Nxd5 9. Qb3', 'Keep the pin.', 'Qa5', '9...Qa5.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 c5 5. Bd3 Nc6 6. Nf3 Bxc3+ 7. bxc3', 'Play the Hübner setup.', 'd6', '7...d6.'),
        ch('plan', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 c5 5. Bd3 Nc6 6. Nf3 Bxc3+ 7. bxc3 d6 8. e4 e5 9. d5 Ne7', 'Why do Black’s pawns go to dark squares?', ['To blunt White’s dark-squared bishop and close the position', 'To prepare ...Bb7', 'To open the h-file', 'They shouldn’t'], 0, 'Closed centre favours Black’s knights over White’s bishops.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'nim-a1',
          title: 'Classical: 4...c5',
          intro: 'Strike the centre right away against 4.Qc2 and use quick development.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 c5 5. dxc5 O-O 6. a3 Bxc5 7. Nf3 Nc6 8. Bg5 Nd4 {Jump with tempo.} 9. Nxd4 Bxd4 10. e3 Qa5 {Pin + pressure.} 11. exd4 Qxg5`,
          summary: 'Versus 4.Qc2: ...c5, ...Bxc5, ...Nc6 and ...Nd4 — tactics on the dark squares.',
        },
        {
          id: 'nim-a2',
          title: 'Rubinstein with ...b6',
          intro: 'Another approach to 4.e3: fianchetto and control e4.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 b6 5. Bd3 Bb7 {Controls e4.} 6. Nf3 O-O 7. O-O d5 8. cxd5 exd5 9. a3 Bd6 10. b4 a6 {Stops b5.}`,
          summary: '...b6/...Bb7 + ...d5 gives Black a solid central grip.',
        },
        {
          id: 'nim-a3',
          title: 'Classical: 4...d5 5.cxd5 exd5 6.Bg5',
          intro: 'A sharp line: ...c5 and ...g5.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 d5 5. cxd5 exd5 6. Bg5 h6 7. Bh4 c5 8. dxc5 g5 9. Bg3 Ne4 10. e3 Qa5 11. Nge2 Bf5 12. Be5 O-O`,
          summary: '...c5 and ...g5: Black seizes the initiative.',
        },
        {
          id: 'nim-a4',
          title: 'Spielmann: 4.Qb3',
          intro: 'Hit back with ...c5 and ...Nc6.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qb3 c5 5. dxc5 Nc6 6. Nf3 Ne4 7. Bd2 Nxd2 8. Nxd2 O-O 9. e3`,
          summary: 'Against 4.Qb3, ...c5 and ...Nc6 develop with tempo.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2', 'Strike immediately.', ['c5', 'O-O', 'd5'], '4...c5 (4...O-O and 4...d5 are also main lines).'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 c5 5. dxc5 O-O 6. a3 Bxc5 7. Nf3 Nc6 8. Bg5', 'Jump into the centre.', 'Nd4', '8...Nd4.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 b6 5. Bd3', 'Control e4.', 'Bb7', '5...Bb7.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 c5 5. dxc5 O-O 6. a3 Bxc5 7. Nf3 Nc6 8. Bg5 Nd4 9. Nxd4 Bxd4 10. e3 Qa5', 'What does 10...Qa5 exploit?', ['The pin on c3 and the loose g5-bishop', 'A weak back rank', 'The d1 square', 'Nothing'], 0, 'After 11.exd4 Qxg5 Black regains the piece.'),
        ch('plan', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 b6 5. Bd3 Bb7 6. Nf3 O-O 7. O-O d5 8. cxd5 exd5 9. a3 Bd6 10. b4', 'Why ...a6 here?', ['To stop b4–b5 gaining queenside space', 'To prepare ...Ra7', 'To trap a bishop', 'To castle queenside'], 0, '...a6 prevents b4–b5.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'nim-p1',
          title: 'Classical main line endgame',
          intro: 'After ...Nxd5 Black forces a queen trade with a slightly worse but solid endgame.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O 5. a3 Bxc3+ 6. Qxc3 b6 7. Bg5 Bb7 8. f3 h6 9. Bh4 d5 10. e3 Nbd7 11. cxd5 Nxd5
          12. Bxd8 Nxc3 13. Bh4 Nd5 {Black has two knights for the bishops; the e3-pawn is a target.} 14. Bf2 c5`,
          summary: 'A known endgame: Black’s active knights and ...c5 compensate for White’s bishop pair.',
        },
        {
          id: 'nim-p2',
          title: 'Kmoch/4.f3: ...d5 and ...c5',
          intro: 'White prepares e4 with f3. Strike in the centre before it happens.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. f3 d5 5. a3 Bxc3+ 6. bxc3 c5 7. cxd5 Nxd5 {Pressure on c3.} 8. dxc5 Qa5 9. e4 Ne7 10. Be3 O-O`,
          summary: 'Versus 4.f3: ...d5, ...Bxc3, ...c5 and ...Qa5 hit White’s weak c-pawns.',
        },
        {
          id: 'nim-p3',
          title: 'Rubinstein: ...Qc7 main line',
          intro: 'The Gligorić main line.',
          line: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O Nc6 8. a3 Bxc3 9. bxc3 dxc4 10. Bxc4 Qc7`,
          summary: 'Main line: ...Bxc3, ...dxc4, ...Qc7 and ...e5.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O 5. a3 Bxc3+ 6. Qxc3 b6 7. Bg5 Bb7 8. f3 h6 9. Bh4 d5 10. e3 Nbd7 11. cxd5', 'Recapture with tempo.', 'Nxd5', '11...Nxd5 hits the queen and unveils the d8–h4 diagonal.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. f3', 'Strike in the centre.', ['d5', 'c5'], '4...d5 (or 4...c5).'),
        mv('1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. f3 d5 5. a3 Bxc3+ 6. bxc3 c5 7. cxd5 Nxd5 8. dxc5', 'Attack c3.', 'Qa5', '8...Qa5.'),
        ch('evaluate', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 O-O 5. a3 Bxc3+ 6. Qxc3 b6 7. Bg5 Bb7 8. f3 h6 9. Bh4 d5 10. e3 Nbd7 11. cxd5 Nxd5 12. Bxd8 Nxc3 13. Bh4 Nd5', 'Who is better?', ['Roughly equal — White’s bishops vs Black’s activity', 'Black is a queen up', 'White is winning a piece', 'Black is getting mated'], 0, 'Material is level; it’s a balanced endgame.'),
        ch('idea', '1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. f3', 'What does White want with 4.f3?', ['To play e4 and build a big centre', 'To fianchetto the king bishop', 'To castle queenside', 'To attack on the h-file'], 0, 'f3 prepares e4.'),
      ],
    },
  ],
};

export default nimzoIndian;
