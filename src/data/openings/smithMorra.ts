import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const smithMorra: Opening = {
  id: 'smith-morra',
  name: 'Smith-Morra Gambit',
  side: 'white',
  group: 'vs the Sicilian',
  eco: 'B21',
  moves: '1. e4 c5 2. d4 cxd4 3. c3',
  difficulty: 2,
  summary:
    'An aggressive anti-Sicilian: sacrifice a pawn for rapid development, open c- and d-files and attack before Black finishes developing.',
  ideas: [
    'Development setup: Nxc3, Nf3, Bc4, O-O, Qe2, Rd1, Bf4',
    'Rooks on c1 and d1 use the open files',
    'Typical tactics: Bxf7+, Nd5, e5 breaks',
    'Declining with ...Nf6 or ...d5 leads to Alapin-style positions',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'smg-b1',
          title: 'Accepted: the classical setup',
          intro: 'Learn the standard piece setup after Black accepts the pawn.',
          line: `1. e4 c5 2. d4 {Offer a pawn.} cxd4 3. c3 {The Smith-Morra! [[c3d4]]} dxc3 4. Nxc3 {A lead in development for the pawn.} Nc6 5. Nf3 d6
          6. Bc4 {Aiming at f7.} e6 7. O-O Nf6 8. Qe2 {Clears d1 for the rook.} Be7 9. Rd1 {Pressure on the d6-pawn. ((d6))} e5 10. h3 {Stops ...Bg4.}`,
          summary: 'Morra setup: Nxc3, Nf3, Bc4, O-O, Qe2, Rd1. h3 keeps Black’s bishop off g4.',
        },
        {
          id: 'smg-b2',
          title: 'Declined: 3...Nf6',
          intro: 'Black can decline with ...Nf6, reaching an Alapin-type position.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 Nf6 {Hitting e4.} 4. e5 Nd5 5. cxd4 {A nice centre for free.} d6 6. Nf3 Nc6 7. Bc4 Nb6 8. Bb5 dxe5 9. Nxe5 Bd7
          10. Nxd7 Qxd7 11. Nc3 {Simple development, with an isolated but active d4-pawn.}`,
          summary: 'Versus 3...Nf6: e5 and cxd4 give White a free centre.',
        },
        {
          id: 'smg-b3',
          title: 'Accepted with ...e6, ...a6, ...b5',
          intro: 'Black can try a Scheveningen-like setup with queenside expansion.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 e6 5. Nf3 a6 6. Bc4 b5 7. Bb3 Bb7 8. O-O d6 9. Qe2 Nd7 10. Rd1 Qc7 11. Bf4 {Pressure on d6 and plans of Rac1.}`,
          summary: 'Even against ...a6/...b5 setups, Qe2, Rd1 and Bf4 put pressure on d6.',
        },
        {
          id: 'smg-b4',
          title: 'The e5 trap',
          intro: 'If Black takes on e5 carelessly, the queen trade leads to Nb5 tricks.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 Nf6 7. e5 dxe5?? 8. Qxd8+ Nxd8 9. Nb5 {Threatening Nc7#!}`,
          summary: 'After 7.e5 dxe5?? 8.Qxd8+ Nxd8 9.Nb5 the threat of Nc7# wins material.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. d4 cxd4', 'Play the Smith-Morra.', 'c3', '3.c3 offers a second pawn for development.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3', 'Recapture.', 'Nxc3', '4.Nxc3 develops.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O Nf6', 'Make room for the rook.', 'Qe2', '8.Qe2 clears d1.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 Nf6', 'Gain space with tempo.', 'e5', '4.e5 kicks the knight.'),
        ch('idea', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O Nf6 8. Qe2 Be7 9. Rd1', 'What is Rd1 aiming at?', ['The d6-pawn', 'The black king', 'The c5 square', 'The a7-pawn'], 0, 'The d-file is open; d6 is Black’s weakness.'),
        ch('evaluate', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3', 'What does White get for the pawn?', ['Faster development and open files', 'Nothing — it’s a blunder', 'A better endgame', 'Two bishops'], 0, 'Development and open c/d-files are the compensation.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'smg-i1',
          title: 'Declined: 3...d5',
          intro: 'Black returns the pawn with ...d5. Recapture on d4 and play normal development.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 d5 4. exd5 Qxd5 5. cxd4 Nc6 6. Nf3 Bg4 7. Be2 e6 8. Nc3 Qa5 9. O-O Nf6 10. h3 {Ask the bishop.}`,
          summary: 'Versus 3...d5: an IQP position with active pieces for White.',
        },
        {
          id: 'smg-i2',
          title: 'The ...Nge7 setup',
          intro: 'Black develops the knight to e7 and g6. White keeps his pieces on active squares.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 a6 7. O-O Nge7 {Heading for g6.} 8. Bg5 {Provoke a weakness.} h6 9. Be3 Ng6
          10. Bb3 Be7 11. Nd4 {Central knight — Nxc6 and Qg4 ideas.}`,
          summary: 'Against ...Nge7–g6, Bg5 provokes ...h6; Nd4 centralises with tempo.',
        },
        {
          id: 'smg-i3',
          title: 'Declined: 3...d3',
          intro: 'Black gives the pawn back to keep the c-file closed. White gets a Maróczy-like bind.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 d3 {Returning the pawn awkwardly.} 4. Bxd3 Nc6 5. c4 {A Maróczy bind.} d6 6. Nc3 g6 7. Nf3 Bg7 8. O-O {Space and easy development.}`,
          summary: 'Versus 3...d3: Bxd3 and c4 grab space.',
        },
        {
          id: 'smg-i4',
          title: '4...e6 5.Nf3 Bb4',
          intro: 'Black pins the c3-knight. Develop and push e5.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 e6 5. Nf3 Bb4 6. Bc4 Nf6 7. e5 Nd5 8. O-O {Fast development.}`,
          summary: 'Against ...Bb4, e5 and O-O exploit Black’s lack of development.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. d4 cxd4 3. c3 d5 4. exd5 Qxd5', 'Recapture the centre pawn.', 'cxd4', '5.cxd4.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 d3', 'Take the pawn.', 'Bxd3', '4.Bxd3 develops with capture.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 d3 4. Bxd3 Nc6', 'Set up a bind.', 'c4', '5.c4 is the Maróczy bind.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 a6 7. O-O Nge7', 'Provoke a weakness.', 'Bg5', '8.Bg5 provokes ...h6 or ...f6.'),
        ch('name', '1. e4 c5 2. d4 cxd4 3. c3 d3 4. Bxd3 Nc6 5. c4', 'What pawn structure is this?', ['Maróczy bind', 'Stonewall', 'Isolated queen pawn', 'Hedgehog'], 0, 'Pawns on c4 and e4 form the Maróczy bind.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'smg-a1',
          title: 'Punishing an early ...Bg4',
          intro: 'If Black pins the f3-knight too early, Bxf7+ and Ng5+ win material.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 Bg4? {Natural but bad.} 7. Bxf7+ {Deflection!} Kxf7 8. Ng5+ {Unmasking the queen on g4.} Ke8 9. Qxg4 {White won back the pawn and Black’s king is exposed.}`,
          summary: 'Bxf7+ and Ng5+ is a pattern every Morra player must know.',
        },
        {
          id: 'smg-a2',
          title: 'Using the open files',
          intro: 'After ...e5, White trades bishops and doubles rooks on the c- and d-files.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O Nf6 8. Qe2 Be7 9. Rd1 e5 10. h3 O-O 11. Be3 Be6
          12. Bxe6 fxe6 13. Rac1 {Both rooks are on open files. Nb5 and Ng5 ideas follow.}`,
          summary: 'Rooks on c1 and d1 + Nb5/Ng5 jumps form the Morra’s positional compensation.',
        },
        {
          id: 'smg-a3',
          title: '...a6, ...b5 and Bf4',
          intro: 'Black expands. Develop the bishop to f4 and use the open files.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 a6 7. O-O b5 8. Bb3 Bc5 9. Bf4`,
          summary: 'Bf4 controls d6 and supports e5 breaks.',
        },
        {
          id: 'smg-a4',
          title: 'Declined: 3...Nf6 4.e5 Nd5 5.Bc4',
          intro: 'An alternative to cxd4: develop the bishop first.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 Nf6 4. e5 Nd5 5. Bc4 Nb6 6. Bb3 d6 7. exd6 Qxd6 8. cxd4`,
          summary: '5.Bc4 hits the knight and keeps a lead in development.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 Bg4', 'Punish the pin!', 'Bxf7+', '7.Bxf7+ Kxf7 8.Ng5+ wins the g4-bishop.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 Bg4 7. Bxf7+ Kxf7', 'Unmask the queen.', 'Ng5+', '8.Ng5+ and Qxg4.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O Nf6 8. Qe2 Be7 9. Rd1 e5 10. h3 O-O 11. Be3 Be6 12. Bxe6 fxe6', 'Put the last rook on an open file.', 'Rac1', '13.Rac1.'),
        ch('idea', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O Nf6 8. Qe2 Be7 9. Rd1 e5 10. h3', 'Why 10.h3?', ['Prevents ...Bg4 pinning the f3-knight', 'Prepares g4', 'Makes luft and nothing else', 'Attacks the e5 pawn'], 0, '...Bg4 would remove a defender of d4/e5 squares.'),
        ch('mistake', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Qc7 7. O-O Nf6 8. Qe2 Ng4 9. h3', 'Why is 9.h3 a famous blunder (Siberian Trap)?', ['9...Nd4! 10.Nxd4?? Qh2#', 'It hangs the e4 pawn', 'It loses the c4-bishop', 'It is illegal'], 0, 'The knight leaps to d4 hitting the queen; if Nxd4, Qh2# follows.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'smg-p1',
          title: 'Against ...a6, ...b5 and ...Ra7',
          intro: 'Black uses the rook-lift ...Ra7–d7 to defend d6. White stays flexible.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O a6 8. Qe2 b5 9. Bb3 Ra7 {The rook defends along the 7th rank.} 10. Rd1 Rd7 11. Be3 {Develop and prepare Rac1.}`,
          summary: 'Against the ...Ra7 setup, finish development: Be3, Rac1, then look for Nd5 or e5 breaks.',
        },
        {
          id: 'smg-p2',
          title: 'Fianchetto defence (4...g6)',
          intro: 'Black fianchettoes and hopes the long diagonal will fight White’s initiative.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 g6 5. Nf3 Bg7 6. Bc4 Nc6 7. O-O d6 8. Qe2 Nf6 9. Rd1 Bg4 10. h3 Bxf3 11. Qxf3 O-O 12. Be3 {Bishop pair and pressure on d6.}`,
          summary: 'Versus the fianchetto, h3 forces ...Bxf3 giving White the bishop pair.',
        },
        {
          id: 'smg-p3',
          title: 'Declined: 3...e5',
          intro: 'Black keeps the c-file closed. Recapture and develop.',
          line: `1. e4 c5 2. d4 cxd4 3. c3 e5 4. Nf3 Nc6 5. cxd4 exd4 6. Bc4 Bb4+ 7. Bd2`,
          summary: 'Against 3...e5, cxd4 and Bc4 give an open game with a lead in development.',
        },
      ],
      quiz: [
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O a6 8. Qe2 b5', 'Retreat the bishop.', 'Bb3', '9.Bb3 keeps the diagonal.'),
        mv('1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 g6 5. Nf3 Bg7 6. Bc4 Nc6 7. O-O d6 8. Qe2 Nf6 9. Rd1 Bg4', 'Ask the bishop.', 'h3', '10.h3 gains the bishop pair.'),
        ch('idea', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O a6 8. Qe2 b5 9. Bb3 Ra7', 'Why ...Ra7?', ['To defend d6 via ...Rd7', 'To attack a2', 'To castle queenside', 'To trap the b3-bishop'], 0, 'The rook swings to d7 to guard the weak d6-pawn.'),
        ch('plan', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 g6 5. Nf3 Bg7 6. Bc4 Nc6 7. O-O d6 8. Qe2 Nf6 9. Rd1 Bg4 10. h3 Bxf3 11. Qxf3 O-O 12. Be3', 'What are White’s long-term trumps?', ['Bishop pair and play against d6', 'An extra pawn', 'A kingside pawn majority', 'A passed a-pawn'], 0, 'Two bishops and pressure on d6 compensate for the pawn.'),
        ch('evaluate', '1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 d6 6. Bc4 e6 7. O-O a6 8. Qe2 b5 9. Bb3 Ra7 10. Rd1 Rd7 11. Be3', 'How do engines usually see the Morra?', ['Black is slightly better objectively, but White has practical chances', 'White is winning by force', 'Black is lost', 'Dead equal endgame'], 0, 'The gambit is objectively dubious but dangerous over the board.'),
      ],
    },
  ],
};

export default smithMorra;
