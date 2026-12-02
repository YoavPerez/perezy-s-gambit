import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const scandinavian: Opening = {
  id: 'scandinavian',
  name: 'Scandinavian Defence',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'B01',
  moves: '1. e4 d5',
  difficulty: 1,
  summary:
    'Hit e4 on move one and force the game onto your terms. Easy to learn: the same setup with ...Qa5, ...c6, ...Bf5 and ...e6 works against almost everything.',
  ideas: [
    'Recapture on d5 with the queen and retreat it to a5, d6 or d8',
    'Develop the light-squared bishop to f5 or g4 before ...e6',
    'The c6–e6 pawn structure is like a solid Caro-Kann',
    'The modern 2...Nf6 version recaptures with the knight instead',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'scd-b1',
          title: 'Main line: 3...Qa5',
          intro: 'The classical Scandinavian: queen to a5, then ...Nf6, ...c6 and ...Bf5.',
          line: `1. e4 d5 {Challenge e4 at once.} 2. exd5 Qxd5 3. Nc3 {Gains a tempo on the queen.} Qa5 {Safe on a5, pinning the c3-knight. [[a5e1]]} 4. d4 Nf6 5. Nf3 c6 {Gives the queen a retreat square on c7.}
          6. Bc4 Bf5 {The bishop gets out before ...e6.} 7. Bd2 e6 8. Qe2 Bb4 9. O-O-O Nbd7 10. a3 Bxc3 11. Bxc3 Qc7 {Solid and safe.}`,
          summary: 'Setup: ...Qa5, ...Nf6, ...c6, ...Bf5, ...e6. The queen drops back to c7 when needed.',
        },
        {
          id: 'scd-b2',
          title: 'Modern: 2...Nf6',
          intro: 'Recapture with the knight instead of the queen and develop smoothly with a fianchetto.',
          line: `1. e4 d5 2. exd5 Nf6 {Delay the recapture.} 3. d4 Nxd5 4. Nf3 g6 5. Be2 Bg7 6. O-O O-O 7. c4 Nb6 {The knight is kicked but now hits c4.} 8. Nc3 Nc6
          9. d5 Ne5 10. Nxe5 Bxe5 {The g7-bishop is powerful on the long diagonal.}`,
          summary: '2...Nf6 and a fianchetto: the bishop on g7 pressures White’s centre.',
        },
        {
          id: 'scd-b3',
          title: 'The ...Qd6 Scandinavian',
          intro: 'A modern queen move: ...Qd6 keeps the queen central and ready for ...a6, ...Nc6 and long castling.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd6 {Central and flexible.} 4. d4 Nf6 5. Nf3 a6 {Keeps Nb5 and Bb5 out.} 6. g3 Bg4 7. Bg2 Nc6 8. Be3 e6 9. O-O Be7 {Solid setup; ...O-O or ...O-O-O next.}`,
          summary: '...Qd6 + ...a6 + ...Nc6 + ...Bg4: a flexible, modern way to play the Scandinavian.',
        },
        {
          id: 'scd-b4',
          title: 'vs 4.Bc4 and Nge2',
          intro: 'White develops the bishop first. Play ...c6 and ...Bf5.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. Bc4 Nf6 5. d3 c6 6. Bd2 Bf5 7. Nge2 e6 8. O-O`,
          summary: 'Against Bc4 + d3, the usual ...c6, ...Bf5, ...e6 setup works.',
        },
      ],
      quiz: [
        mv('1. e4', 'Play the Scandinavian.', 'd5', '1...d5 hits e4.'),
        mv('1. e4 d5 2. exd5', 'Recapture with the queen.', ['Qxd5', 'Nf6'], '2...Qxd5 (or 2...Nf6, the modern version).'),
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3', 'Move the queen to its main square.', ['Qa5', 'Qd6', 'Qd8'], '3...Qa5 is the main line; ...Qd6 and ...Qd8 are also played.'),
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4', 'Develop the light-squared bishop before ...e6.', 'Bf5', '6...Bf5 gets the bishop outside the chain.'),
        ch('idea', '1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6', 'Why ...c6?', ['To give the queen a retreat on c7 and control d5/b5', 'To prepare ...c5 next', 'To trap the c4-bishop', 'To castle queenside faster'], 0, '...c6 secures the queen’s escape and covers b5.'),
        ch('mistake', '1. e4 d5 2. exd5 Qxd5 3. Nc3', 'What is wrong with 3...Qe5+?', ['After 4.Be2 or 4.Nge2 the queen will be hit again, losing time', 'It is illegal', 'It loses the queen immediately', 'Nothing — it is the main line'], 0, 'The queen becomes a target in the centre; ...Qa5/...Qd6 are better.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'scd-i1',
          title: 'Facing the Ne5 + g4 attack',
          intro: 'A dangerous try: White chases the f5-bishop with Ne5 and g4. Stay calm and trade knights.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 c6 5. Nf3 Nf6 6. Bc4 Bf5 7. Ne5 e6 8. g4 {Chasing the bishop.} Bg6 9. h4 Nbd7 {Challenge the strong e5-knight.}
          10. Nxd7 Nxd7 11. h5 Be4 {The bishop finds a safe outpost.}`,
          summary: 'Against Ne5 + g4 + h4: ...Bg6, ...Nbd7 and ...Be4 keep the bishop alive.',
        },
        {
          id: 'scd-i2',
          title: 'Modern: 3.d4 Bg4',
          intro: 'Instead of recapturing at once, pin the knight. If White defends, take on d5 with the queen.',
          line: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 {Develop with a pin.} 4. Be2 Bxe2 5. Qxe2 Qxd5 {Now regain the pawn.} 6. Nf3 e6 7. O-O Be7 8. c4 Qh5 {The queen eyes the kingside.} 9. Nc3 Nc6`,
          summary: '...Bg4 trades White’s bishop, then ...Qxd5 regains the pawn with easy development.',
        },
        {
          id: 'scd-i3',
          title: 'vs 3.Nf3: ...Bg4 and long castling',
          intro: 'If White avoids Nc3, keep the queen in the centre and castle queenside.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nf3 Bg4 4. Be2 Nc6 {Pressure on d4.} 5. d4 O-O-O {Pinning the d4-pawn!} 6. c3 Nf6 7. O-O e5 {Strike in the centre while the d4-pawn is pinned against the queen: Black's pieces are very active.}`,
          summary: 'Against 3.Nf3, ...Bg4, ...Nc6, ...O-O-O and ...e5 put heavy pressure on d4.',
        },
        {
          id: 'scd-i4',
          title: 'Modern: 3.Bb5+',
          intro: 'White checks to disrupt. Block and recapture on d5.',
          line: `1. e4 d5 2. exd5 Nf6 3. Bb5+ Bd7 4. Be2 Nxd5 5. d4 Bf5 6. Nf3 e6 7. O-O Be7 8. c4 Nb6`,
          summary: 'Against 3.Bb5+, ...Bd7 and ...Nxd5 give a comfortable game.',
        },
      ],
      quiz: [
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 c6 5. Nf3 Nf6 6. Bc4 Bf5 7. Ne5 e6 8. g4', 'Save the bishop.', 'Bg6', '8...Bg6.'),
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 c6 5. Nf3 Nf6 6. Bc4 Bf5 7. Ne5 e6 8. g4 Bg6 9. h4', 'Challenge the e5-knight.', 'Nbd7', '9...Nbd7 trades the attacker.'),
        mv('1. e4 d5 2. exd5 Nf6 3. d4', 'Develop with a pin.', ['Bg4', 'Nxd5'], '3...Bg4 (Portuguese idea) or 3...Nxd5.'),
        mv('1. e4 d5 2. exd5 Qxd5 3. Nf3 Bg4 4. Be2 Nc6 5. d4', 'Castle and pin the d-pawn.', 'O-O-O', '5...O-O-O.'),
        ch('plan', '1. e4 d5 2. exd5 Qxd5 3. Nf3 Bg4 4. Be2 Nc6 5. d4 O-O-O', 'What is Black targeting?', ['The d4-pawn', 'The h2-pawn', 'The f2 square', 'The a2-pawn'], 0, 'Rook, queen, knight and bishop (vs f3) all pressure d4.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'scd-a1',
          title: 'vs 3.c4: transpose to the Panov',
          intro: 'Against the Modern Scandinavian, White sometimes tries to keep the pawn with c4. ...c6 and transposition is a safe answer.',
          line: `1. e4 d5 2. exd5 Nf6 3. c4 c6 {Offering a pawn.} 4. d4 cxd5 {Now it’s a Caro-Kann Panov.} 5. Nc3 Nc6 6. Nf3 Bg4 7. cxd5 Nxd5 8. Qb3 Bxf3 9. gxf3 e6
          10. Qxb7 Nxd4 11. Bb5+ Nxb5 12. Qc6+ Ke7 13. Qxb5 Qd7 14. Nxd5+ Qxd5 15. Qxd5 exd5 {An equal endgame.}`,
          summary: 'After 3.c4 c6 4.d4 cxd5 you’re in the Panov — know the forcing Qb3 line to an equal endgame.',
        },
        {
          id: 'scd-a2',
          title: 'Nd5 trick in the main line',
          intro: 'White can jump Nd5 to force a trade on f6. Recapture with the queen and develop smoothly.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Bd2 c6 8. Nd5 {Hitting the queen.} Qd8 9. Nxf6+ Qxf6 10. Qe2 Nd7 11. O-O-O Be7`,
          summary: 'Nd5 is no threat: ...Qd8 and ...Qxf6 leave Black solid.',
        },
        {
          id: 'scd-a3',
          title: '...Qd6 and long castling',
          intro: 'With the queen on d6, castle long and attack.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qd6 4. d4 Nf6 5. Nf3 a6 6. Be2 Nc6 7. O-O Bf5 8. Be3 O-O-O`,
          summary: '...Qd6, ...a6, ...Nc6, ...Bf5 and ...O-O-O: an aggressive setup.',
        },
        {
          id: 'scd-a4',
          title: '...Bg4 vs 6.Bc4',
          intro: 'An alternative to ...Bf5: pin the knight.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4 Bg4 7. h3 Bh5 8. g4 Bg6 9. Ne5 e6 10. h4 Nbd7`,
          summary: 'Against g4 + h4, keep the bishop on g6 and trade the e5-knight.',
        },
      ],
      quiz: [
        mv('1. e4 d5 2. exd5 Nf6 3. c4', 'Offer a pawn to transpose.', 'c6', '3...c6 aims for a Panov structure.'),
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Bd2 c6 8. Nd5', 'Save the queen.', 'Qd8', '8...Qd8.'),
        ch('name', '1. e4 d5 2. exd5 Nf6 3. c4 c6 4. d4 cxd5', 'Which opening have we transposed to?', ['Caro-Kann Panov Attack', 'French Exchange', 'Queen’s Gambit Accepted', 'Alapin Sicilian'], 0, 'The structure is the Caro-Kann Panov.'),
        ch('evaluate', '1. e4 d5 2. exd5 Nf6 3. c4 c6 4. d4 cxd5 5. Nc3 Nc6 6. Nf3 Bg4 7. cxd5 Nxd5 8. Qb3 Bxf3 9. gxf3 e6 10. Qxb7 Nxd4 11. Bb5+ Nxb5 12. Qc6+ Ke7 13. Qxb5 Qd7 14. Nxd5+ Qxd5 15. Qxd5 exd5', 'Evaluate the endgame.', ['Roughly equal', 'White is winning', 'Black is winning', 'Black is lost because of the king'], 0, 'Material is level; it’s a balanced endgame.'),
        ch('idea', '1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5', 'Why put the queen on a5?', ['It is safe and pins the c3-knight', 'It attacks a2', 'It prepares ...Qh5', 'To protect c7'], 0, 'On a5 the queen is out of reach and pins Nc3 after d4/Bd2 moves.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'scd-p1',
          title: 'Main line deep: the g4 push',
          intro: 'Continue the main line after the bishop trade on c3. White often throws in g4 — know the tactical answer.',
          line: `1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4 Bf5 7. Bd2 e6 8. Qe2 Bb4 9. O-O-O Nbd7 10. a3 Bxc3 11. Bxc3 Qc7 12. Ne5 O-O {Castle first — safety before activity.}
          13. g4 {Chasing the bishop.} Nxe5 {Remove the e5-knight first.} 14. dxe5 Nxg4 {The f5-bishop guards g4, so the knight grabs the pawn! ((g4))}`,
          summary: 'In the main line, castle short and be ready for g4: ...Nxe5 and ...Nxg4 win a pawn because the f5-bishop covers g4.',
        },
        {
          id: 'scd-p2',
          title: 'Portuguese Gambit',
          intro: 'The sharpest modern line: ...Bg4 and ...Bf5 sacrifice a pawn for development.',
          line: `1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. Bb5+ Nbd7 6. c4 e6 {Gambit: Black opens lines.} 7. dxe6 Bxe6 8. d5 Bf5 9. Nc3 Bb4 {Pressure on c3 and quick castling.}`,
          summary: 'The Portuguese Gambit gives a pawn for rapid development — great for aggressive players.',
        },
        {
          id: 'scd-p3',
          title: 'Modern: 3.d4 Nxd5 4.c4 Nb6',
          intro: 'White chases the knight. Fianchetto and hit d4.',
          line: `1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. c4 Nb6 5. Nf3 g6 6. Nc3 Bg7 7. h3 O-O 8. Be3 Nc6 9. Qd2 e5 10. d5 Ne7`,
          summary: 'Modern: ...Nb6, ...g6 and ...e5 pressure White’s centre.',
        },
      ],
      quiz: [
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4 Bf5 7. Bd2 e6 8. Qe2 Bb4 9. O-O-O Nbd7 10. a3 Bxc3 11. Bxc3', 'Retreat the queen.', 'Qc7', '11...Qc7.'),
        mv('1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4 Bf5 7. Bd2 e6 8. Qe2 Bb4 9. O-O-O Nbd7 10. a3 Bxc3 11. Bxc3 Qc7 12. Ne5 O-O 13. g4 Nxe5 14. dxe5', 'The f6-knight is attacked. Find the best square.', 'Nxg4', '14...Nxg4! — the f5-bishop protects the knight.'),
        mv('1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3', 'Retreat the bishop.', 'Bf5', '4...Bf5.'),
        ch('idea', '1. e4 d5 2. exd5 Nf6 3. d4 Bg4 4. f3 Bf5 5. Bb5+ Nbd7 6. c4 e6', 'What is Black doing?', ['Sacrificing a pawn to open lines and develop', 'Defending the d5 pawn', 'Preparing ...g5', 'Trading queens'], 0, 'It’s a gambit for activity.'),
        ch('plan', '1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 c6 6. Bc4 Bf5 7. Bd2 e6 8. Qe2 Bb4 9. O-O-O Nbd7 10. a3 Bxc3 11. Bxc3 Qc7 12. Ne5', 'Opposite-side castling is coming. What should Black do now?', ['Castle short — king safety first', 'Grab a pawn with ...Qxe5', 'Play ...h5 to stop g4 forever', 'Leave the king in the centre'], 0, '12...O-O; Black’s solid structure makes White’s pawn storm hard to execute.'),
      ],
    },
  ],
};

export default scandinavian;
