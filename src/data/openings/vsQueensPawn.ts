import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const vsQueensPawn: Opening = {
  id: 'vs-queens-pawn',
  name: '1...Nf6 vs London, Colle & co.',
  side: 'black',
  group: 'vs 1.d4',
  eco: 'A45–A48, D02–D05',
  moves: '1. d4 Nf6',
  difficulty: 1,
  summary:
    'Most club players don’t play 2.c4. Here is a simple ...Nf6 / ...e6 / ...c5 setup against the London, Colle, Zukertort, Torre, Trompowsky, Jobava and Veresov — plus how to meet 2.c4 sidelines.',
  ideas: [
    '...e6, ...c5 and ...d5 work against almost every system',
    'Against the London, ...Qb6 hits b2 and ...Bd6 trades the strong bishop',
    'Against the Colle, meet e4 by exchanging and using ...Qc7/...Rd8',
    'Against Bg5 systems, ...h6 and ...Ne4 or ...c5 gain the bishop pair',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'qps-b1',
          title: 'vs the London (2.Bf4)',
          intro: 'Play ...e6, ...c5, ...Nc6, ...d5 and ...Bd6 to trade White’s best bishop.',
          line: `1. d4 Nf6 2. Bf4 e6 3. e3 c5 {Hit the centre.} 4. c3 Nc6 5. Nd2 d5 6. Ngf3 Bd6 {Challenge the London bishop.} 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7`,
          summary: 'vs London: ...e6, ...c5, ...Nc6, ...d5, ...Bd6, ...b6/...Bb7.',
        },
        {
          id: 'qps-b2',
          title: 'vs the London: ...Qb6',
          intro: 'With White’s bishop on f4, b2 is weak. ...Qb6 forces an awkward defence.',
          line: `1. d4 Nf6 2. Nf3 e6 3. Bf4 c5 4. e3 Qb6 {Hitting b2.} 5. Qc1 Nc6 6. c3 d5 7. Nbd2 Nh5! {Chase the London bishop. Careful: 7...Bd6?? would hang a piece to Bxd6, because the c6-knight blocks the queen's path back to d6.} 8. Be5 Be7 {Now the bishop can retreat safely and ...Nxe5 is a threat.} 9. Bd3 O-O {King to safety. Black can trade on e5 whenever it suits and has a comfortable game.}`,
          summary: '...Qb6 against the London forces Qc1 or Qb3; then ...Nh5 chases the London bishop. Watch out: ...Bd6 with a knight on c6 can hang a piece.',
        },
        {
          id: 'qps-b3',
          title: 'vs the Colle (2.Nf3, 3.e3)',
          intro: 'White prepares e4. Develop and meet e4 actively.',
          line: `1. d4 Nf6 2. Nf3 e6 3. e3 c5 4. Bd3 d5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. dxc5 Bxc5 9. e4 Qc7 {Hits e5 and prepares ...Rd8.}`,
          summary: 'vs Colle: symmetrical development, then ...Qc7 and ...Rd8 against e4.',
        },
        {
          id: 'qps-b4',
          title: 'vs the Trompowsky (2.Bg5)',
          intro: 'Keep the pawn structure with ...e6 and win the bishop pair.',
          line: `1. d4 Nf6 2. Bg5 e6 3. e4 h6 4. Bxf6 Qxf6 5. Nc3 d6 6. Qd2 g5 {Space on the kingside; the bishop pair is long-term.}`,
          summary: 'vs Trompowsky: ...e6 and ...Qxf6 — the bishop pair.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. Bf4', 'Solid setup move.', ['e6', 'c5', 'd5'], '2...e6.'),
        mv('1. d4 Nf6 2. Bf4 e6 3. e3', 'Hit the centre.', ['c5', 'd5'], '3...c5.'),
        mv('1. d4 Nf6 2. Nf3 e6 3. Bf4 c5 4. e3', 'Attack b2.', 'Qb6', '4...Qb6.'),
        mv('1. d4 Nf6 2. Bf4 e6 3. e3 c5 4. c3 Nc6 5. Nd2 d5 6. Ngf3', 'Challenge the London bishop.', 'Bd6', '6...Bd6.'),
        ch('idea', '1. d4 Nf6 2. Nf3 e6 3. Bf4 c5 4. e3 Qb6', 'Why ...Qb6?', ['The f4-bishop left b2 undefended', 'To prepare ...Qh6', 'To defend d6', 'To castle queenside'], 0, 'b2 is weak once the bishop goes to f4.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'qps-i1',
          title: 'vs the Torre (3.Bg5)',
          intro: 'Ask the bishop with ...h6, exchange on d4 and develop.',
          line: `1. d4 Nf6 2. Nf3 e6 3. Bg5 c5 4. e3 h6 5. Bh4 cxd4 6. exd4 Be7 7. Nbd2 d6 8. c3 Nbd7 9. Bd3 b6 10. O-O Bb7`,
          summary: 'vs Torre: ...c5, ...h6, ...cxd4, then a hedgehog-style setup.',
        },
        {
          id: 'qps-i2',
          title: 'vs the Zukertort (b3)',
          intro: 'White fianchettoes on b2. Mirror with ...b6/...Bb7 and hit the centre.',
          line: `1. d4 Nf6 2. Nf3 e6 3. e3 b6 4. Bd3 Bb7 5. O-O c5 6. b3 Be7 7. Bb2 O-O 8. c4 cxd4 9. exd4 d5`,
          summary: 'vs Zukertort: ...b6, ...Bb7, ...c5 and ...d5.',
        },
        {
          id: 'qps-i3',
          title: 'vs the Jobava London (2.Nc3, 3.Bf4)',
          intro: 'Stop Nb5 with ...a6, then play ...e6 and ...c5.',
          line: `1. d4 Nf6 2. Nc3 d5 3. Bf4 a6 {No Nb5 tricks.} 4. e3 e6 5. Nf3 c5 6. Bd3 Nc6 7. O-O Bd6`,
          summary: 'vs Jobava: ...d5, ...a6, ...e6, ...c5, ...Bd6.',
        },
        {
          id: 'qps-i4',
          title: 'vs the Veresov (3.Bg5)',
          intro: 'Develop with ...Nbd7 so that Bxf6 can be met by ...Nxf6.',
          line: `1. d4 Nf6 2. Nc3 d5 3. Bg5 Nbd7 4. Nf3 h6 5. Bh4 e6 6. e3 Be7 7. Bd3 c5 8. O-O O-O`,
          summary: 'vs Veresov: ...Nbd7, ...h6, ...e6, ...Be7, ...c5.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. Nf3 e6 3. Bg5 c5 4. e3', 'Ask the bishop.', 'h6', '4...h6.'),
        mv('1. d4 Nf6 2. Nf3 e6 3. e3 b6 4. Bd3', 'Fianchetto.', 'Bb7', '4...Bb7.'),
        mv('1. d4 Nf6 2. Nc3 d5 3. Bf4', 'Prevent Nb5.', ['a6', 'e6', 'c5'], '3...a6.'),
        mv('1. d4 Nf6 2. Nc3 d5 3. Bg5', 'Protect the f6-knight’s recapture.', ['Nbd7', 'e6'], '3...Nbd7.'),
        ch('name', '1. d4 Nf6 2. Nf3 e6 3. e3 b6 4. Bd3 Bb7 5. O-O c5 6. b3', 'What is this White system called?', ['Colle–Zukertort', 'London', 'Torre', 'Trompowsky'], 0, 'b3 + Bb2 is the Zukertort.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'qps-a1',
          title: 'vs 3.g3: Catalan without c4',
          intro: 'White fianchettoes. Play ...d5, ...Be7 and take on c4 when it comes.',
          line: `1. d4 Nf6 2. Nf3 e6 3. g3 d5 4. Bg2 Be7 5. O-O O-O 6. c4 dxc4 7. Qc2 a6 8. Qxc4 b5 9. Qc2 Bb7`,
          summary: 'vs the fianchetto: ...d5, ...Be7, ...dxc4, ...a6, ...b5, ...Bb7.',
        },
        {
          id: 'qps-a2',
          title: 'vs 2.c4 e6 3.Nf3: Queen’s Indian',
          intro: 'If White avoids Nc3, play the Queen’s Indian with ...b6 and ...Ba6.',
          line: `1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3 Ba6 {Hitting c4.} 5. b3 Bb4+ 6. Bd2 Be7 7. Bg2 c6 8. Bc3 d5 9. Nbd2 Nbd7 10. O-O O-O`,
          summary: 'QID: ...b6, ...Ba6, ...Bb4+, ...Be7, ...c6/...d5.',
        },
        {
          id: 'qps-a3',
          title: 'vs 2.c4 e6 3.Nf3: Bogo-Indian',
          intro: 'An easier alternative: ...Bb4+ and ...Qe7.',
          line: `1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+ 4. Bd2 Qe7 5. g3 Nc6 6. Nc3 Bxc3 7. Bxc3 Ne4 8. Rc1 O-O 9. Bg2 d6 10. d5 Nxc3 11. Rxc3 Nd8`,
          summary: 'Bogo: ...Bb4+, ...Qe7, ...Nc6, ...Ne4 and ...e5.',
        },
        {
          id: 'qps-a4',
          title: 'vs the Stonewall Attack',
          intro: 'White plays e3, Bd3 and f4. Hit the centre with ...c5 and ...Nc6.',
          line: `1. d4 Nf6 2. e3 e6 3. Bd3 c5 4. c3 d5 5. f4 Nc6 6. Nf3 Bd6 7. O-O O-O 8. Ne5 Qc7 {Pressure on e5.}`,
          summary: 'vs Stonewall: ...c5, ...Nc6, ...Bd6 and ...Qc7 target e5.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. c4 e6 3. Nf3', 'Queen’s Indian move.', ['b6', 'Bb4+', 'd5'], '3...b6.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3', 'Hit c4.', ['Ba6', 'Bb7'], '4...Ba6.'),
        mv('1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+ 4. Bd2', 'Keep the bishop.', ['Qe7', 'Bxd2+', 'a5'], '4...Qe7.'),
        mv('1. d4 Nf6 2. e3 e6 3. Bd3 c5 4. c3 d5 5. f4 Nc6 6. Nf3 Bd6 7. O-O O-O 8. Ne5', 'Pressure e5.', 'Qc7', '8...Qc7.'),
        ch('plan', '1. d4 Nf6 2. Nf3 e6 3. g3 d5 4. Bg2 Be7 5. O-O O-O 6. c4', 'What is a good plan?', ['...dxc4 and ...a6/...b5', '...g5', '...Qe8–h5', '...e5 immediately'], 0, 'Take c4 and expand.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'qps-p1',
          title: 'vs the London: ...b6 hedgehog',
          intro: 'A flexible setup that avoids theory: ...b6, ...Bb7, ...c5 and ...d6.',
          line: `1. d4 Nf6 2. Bf4 e6 3. e3 b6 4. Nf3 Bb7 5. h3 c5 6. c3 Be7 7. Nbd2 O-O 8. Bd3 d6`,
          summary: '...b6/...Bb7/...d6 keeps e5 and d5 for later.',
        },
        {
          id: 'qps-p2',
          title: 'Trompowsky: 2...Ne4',
          intro: 'The sharpest answer: chase the bishop and hit b2.',
          line: `1. d4 Nf6 2. Bg5 Ne4 3. Bf4 c5 4. f3 Qa5+ 5. c3 Nf6 6. Nd2 cxd4 7. Nb3 Qb6 8. Qxd4 Nc6 9. Qxb6 axb6`,
          summary: '...Ne4, ...c5 and ...Qa5+ — active play and an easy endgame.',
        },
        {
          id: 'qps-p3',
          title: 'vs the Catalan: 3...Bb4+',
          intro: 'Against 2.c4 e6 3.g3, check first and then play ...d5.',
          line: `1. d4 Nf6 2. c4 e6 3. g3 Bb4+ 4. Bd2 Be7 5. Bg2 d5 6. Nf3 O-O 7. O-O c6 8. Qc2 b6`,
          summary: 'Bogo-Catalan: ...Bb4+ puts the white bishop on an awkward d2.',
        },
      ],
      quiz: [
        mv('1. d4 Nf6 2. Bg5', 'Chase the bishop.', ['Ne4', 'e6'], '2...Ne4.'),
        mv('1. d4 Nf6 2. Bg5 Ne4 3. Bf4', 'Hit the centre.', ['c5', 'd5'], '3...c5.'),
        mv('1. d4 Nf6 2. Bg5 Ne4 3. Bf4 c5 4. f3', 'Check!', 'Qa5+', '4...Qa5+.'),
        mv('1. d4 Nf6 2. c4 e6 3. g3', 'Check first.', ['Bb4+', 'd5'], '3...Bb4+.'),
        ch('idea', '1. d4 Nf6 2. Bf4 e6 3. e3 b6', 'What is the idea of ...b6?', ['Fianchetto the bishop to control e4', 'Prepare ...Ba6 only', 'Defend c5', 'Attack the f4 bishop'], 0, 'The b7-bishop fights for e4.'),
      ],
    },
  ],
};

export default vsQueensPawn;
