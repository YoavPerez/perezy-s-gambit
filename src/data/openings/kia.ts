import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const kia: Opening = {
  id: 'kia',
  name: 'King’s Indian Attack',
  side: 'white',
  group: 'Flank openings',
  eco: 'A07–A08',
  moves: '1. Nf3 d5 2. g3',
  difficulty: 1,
  summary:
    'A system opening: Nf3, g3, Bg2, O-O, d3, Nbd2 and e4. Bobby Fischer used it to build crushing kingside attacks with e5.',
  ideas: [
    'Same setup against almost everything — little theory',
    'e4 break, then e5 to gain space on the kingside',
    'Knight route Nbd2–f1–h2/e3 and h4 for the attack',
    'Fischer’s plan: Re1, e5, Nf1, h4, Bf4',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'kia-b1',
          title: 'The KIA setup',
          intro: 'Learn the basic setup: knight, fianchetto, castle, d3, Nbd2, e4.',
          line: `1. Nf3 {Flexible development.} d5 2. g3 {Prepare the fianchetto.} Nf6 3. Bg2 c6 4. O-O {Castle early.} Bg4 {Black pins the knight.}
          5. d3 Nbd7 6. Nbd2 e5 {Black builds a big centre.} 7. e4 {The KIA break: challenge d5 and e5.}`,
          summary: 'Setup: Nf3, g3, Bg2, O-O, d3, Nbd2, e4. Then decide between exd5 or keeping tension.',
        },
        {
          id: 'kia-b2',
          title: 'Against the French-style setup',
          intro: 'If Black plays ...e6 and ...c5, White builds the classical KIA and fights for e5.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 {The rook supports e4 and later e5. [[e1e5]]}`,
          summary: 'Re1 prepares e5, which gains space and drives the f6-knight away from the kingside.',
        },
        {
          id: 'kia-b3',
          title: 'vs ...Nc6 and ...e5',
          intro: 'Black builds a classical centre. Play d3, Nbd2 and e4 as usual.',
          line: `1. Nf3 d5 2. g3 Nc6 3. Bg2 e5 {Big centre.} 4. d3 Nf6 5. O-O Be7 6. Nbd2 O-O 7. e4 {Challenge the centre — a reversed Pirc/King’s Indian.}`,
          summary: 'The KIA works against everything: Bg2, O-O, d3, Nbd2 and e4.',
        },
        {
          id: 'kia-b4',
          title: 'vs ...c5, ...Nc6 and ...e6',
          intro: 'Black builds a reversed King’s Indian centre. Play d3, Nbd2 and e4 anyway.',
          line: `1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. O-O e6 5. d3 Nf6 6. Nbd2 Be7 7. e4 O-O 8. Re1 {e5 and a kingside attack next.}`,
          summary: 'Same plan as always: e4, Re1, e5 and attack.',
        },
      ],
      quiz: [
        mv('1. Nf3 d5', 'Prepare the fianchetto.', 'g3', '2.g3 then Bg2.'),
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 c6 4. O-O Bg4 5. d3 Nbd7 6. Nbd2 e5', 'Make the KIA central break.', 'e4', '7.e4 challenges Black’s centre.'),
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6', 'Support the e-pawn.', 'Re1', '8.Re1 prepares e5.'),
        ch('idea', '1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1', 'Why is e5 a key goal?', ['It kicks the f6-knight and gains kingside space', 'It wins the d5 pawn', 'It opens the long diagonal for Black', 'It prepares queenside castling'], 0, 'e5 removes the best defender of Black’s king and gains space.'),
        ch('name', '1. Nf3 d5 2. g3 Nf6 3. Bg2 c6 4. O-O Bg4 5. d3 Nbd7 6. Nbd2 e5 7. e4', 'Which opening system is this?', ['King’s Indian Attack', 'King’s Indian Defence', 'English Opening', 'Réti Gambit'], 0, 'White’s setup is the King’s Indian Attack.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'kia-i1',
          title: 'When Black takes on e4',
          intro: 'If Black releases the tension with ...dxe4, White gets a clean structure with the e4 pawn and the Nc4 idea.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 dxe4 8. dxe4 Nc6 9. c3 e5 10. Qe2 Qc7
          11. Nc4 {The knight eyes d6 and e5; a4 can support it.}`,
          summary: 'After ...dxe4 dxe4, the d-file opens; c3, Qe2 and Nc4 are standard, with a later a4.',
        },
        {
          id: 'kia-i2',
          title: 'Against ...Bf5: the Qe1 trick',
          intro: 'If Black puts the bishop on f5, White prepares e4 with tempo using the queen.',
          line: `1. Nf3 d5 2. g3 Bf5 3. Bg2 e6 4. O-O Nf6 5. d3 h6 {Gives the bishop a retreat on h7.} 6. Nbd2 Be7
          7. Qe1 {Supports e4 without allowing a queen trade on the d-file.} O-O 8. e4 Bh7 9. Qe2 {The queen settles; e5 next.}`,
          summary: 'Qe1 supports e4 against ...Bf5 setups. Then e5 with a kingside space advantage.',
        },
        {
          id: 'kia-i3',
          title: 'Réti transposition with c4',
          intro: 'Instead of e4, hit d5 with c4 and fianchetto the other bishop.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. c4 {The Réti approach.} O-O 6. b3 c5 7. Bb2 Nc6 8. e3 {Double fianchetto: both bishops aim at the centre.}`,
          summary: 'c4 + b3 + Bb2: the Réti setup puts pressure on d5 and the long diagonal.',
        },
        {
          id: 'kia-i4',
          title: 'vs ...Bg4 and ...Bc5',
          intro: 'Black develops actively. Use h3 and Qe1 to prepare e4–e5.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 Bg4 4. O-O Nbd7 5. d3 e6 6. Nbd2 Bc5 7. e4 O-O 8. h3 Bh5 9. Qe1 {Unpin and prepare e5 or Nh4.}`,
          summary: 'Against ...Bg4, h3 and Qe1 free the f3-knight.',
        },
      ],
      quiz: [
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 dxe4', 'Recapture.', 'dxe4', '8.dxe4 opens the d-file.'),
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 dxe4 8. dxe4 Nc6 9. c3 e5 10. Qe2 Qc7', 'Find the active knight move.', 'Nc4', '11.Nc4 eyes d6 and e5.'),
        mv('1. Nf3 d5 2. g3 Bf5 3. Bg2 e6 4. O-O Nf6 5. d3 h6 6. Nbd2 Be7', 'Prepare e4 with the queen.', ['Qe1', 'Re1'], '7.Qe1 (or 7.Re1) supports e4.'),
        ch('plan', '1. Nf3 d5 2. g3 Bf5 3. Bg2 e6 4. O-O Nf6 5. d3 h6 6. Nbd2 Be7 7. Qe1 O-O 8. e4 Bh7', 'What is White’s next aim?', ['Play e5 and gain kingside space', 'Trade queens', 'Play b4–b5', 'Retreat the knight to b1'], 0, 'e5 is the standard space-gaining advance.'),
        ch('idea', '1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 dxe4 8. dxe4', 'What changed after the exchange on e4?', ['The d-file opened and White’s e4 pawn is secure', 'White lost a pawn', 'Black won the bishop pair', 'Black can no longer castle'], 0, 'The open d-file means queen trades and piece play matter.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'kia-a1',
          title: 'Reversed King’s Indian',
          intro: 'If Black builds a big centre with ...c5, ...Nc6 and ...e5, it’s a King’s Indian Defence with colours reversed.',
          line: `1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. O-O e5 {A big centre.} 5. d3 Nf6 6. e4 d4 {Black closes the centre.}
          7. Na3 {Heading to c4.} Be7 8. Nc4 Qc7 9. a4 {Fix the knight on c4 and prevent ...b5.}`,
          summary: 'Versus ...d4, White plays Na3–c4, a4 and later Nh4/f4 — a KID with an extra tempo.',
        },
        {
          id: 'kia-a2',
          title: 'Double fianchetto vs ...g6',
          intro: 'If Black also fianchettoes, White keeps building and prepares e4 with Nbd2 and c3.',
          line: `1. Nf3 d5 2. g3 g6 3. Bg2 Bg7 4. O-O e5 5. d3 Ne7 6. e4 O-O 7. Nbd2 Nbc6 8. c3 a5 9. Re1 {Solid: White waits to play exd5 or d4 at the right moment.}`,
          summary: 'Against a mirrored setup, c3 + Re1 keeps flexibility for d4 or exd5.',
        },
        {
          id: 'kia-a3',
          title: 'vs the ...g6 fianchetto',
          intro: 'Black copies the setup. Play c3 and e4 for a reversed Pirc.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 g6 4. O-O Bg7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. c3 {Solid centre; Re1 and e5 or exd5 follow.}`,
          summary: 'Versus a symmetrical fianchetto, c3 + e4 gives a comfortable centre.',
        },
        {
          id: 'kia-a4',
          title: 'Réti gambit: 5.c4',
          intro: 'Against ...c6 and ...Bf5, strike with c4 instead of e4.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 c6 4. O-O Bf5 5. c4 e6 6. cxd5 exd5 7. d3 Be7 8. Nc3 O-O 9. Bf4 {Minority attack ideas with b4–b5.}`,
          summary: 'When Black’s bishop is outside on f5, c4 targets the queenside.',
        },
      ],
      quiz: [
        mv('1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. O-O e5 5. d3 Nf6 6. e4 d4', 'Head for c4 with the knight.', 'Na3', '7.Na3 → Nc4.'),
        mv('1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. O-O e5 5. d3 Nf6 6. e4 d4 7. Na3 Be7 8. Nc4 Qc7', 'Secure the knight.', 'a4', '9.a4 stops ...b5.'),
        ch('idea', '1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. O-O e5 5. d3 Nf6 6. e4 d4', 'This structure is a reversed…', ['King’s Indian Defence', 'French Defence', 'Caro-Kann', 'Grünfeld'], 0, 'White plays the KID setup with an extra tempo.'),
        ch('plan', '1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. O-O e5 5. d3 Nf6 6. e4 d4 7. Na3 Be7 8. Nc4 Qc7 9. a4', 'Which kingside break fits this reversed KID?', ['Nh4 and f4', 'b4 only', 'Qd1–a4', 'h3 and Kh2 only'], 0, 'Like Black in the KID, White goes Nh4 + f4.'),
        mv('1. Nf3 d5 2. g3 g6 3. Bg2 Bg7 4. O-O e5 5. d3 Ne7', 'Strike in the centre.', ['e4', 'c4'], '6.e4 is the KIA move; 6.c4 is also good.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'kia-p1',
          title: 'Fischer’s attack: e5 and Nf1',
          intro: 'The classic plan: e5 gains space, the knight goes f1–h2/e3, and h4 launches the attack.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 b5 {Black races on the queenside.}
          9. e5 {Space! The f6-knight must leave.} Nd7 10. Nf1 {Heading to h2 or e3.} a5 11. h4 {The attack begins: Bf4, N1h2, h5.} b4 12. Bf4 a4 13. a3 {Slows Black’s pawns.}`,
          summary: 'Fischer’s KIA: e5, Nf1, h4, Bf4, N1h2–g4. A race — White attacks the king, Black the queenside.',
        },
        {
          id: 'kia-p2',
          title: 'The Qe2 setup',
          intro: 'A modern alternative: Qe2 supports e4 and e5 while keeping Re1 flexible.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 Qc7 9. Qe2 b5
          10. e5 Nd7 11. Nf1 c4 12. h4 {Same plan, different queen: the e5 pawn is well supported.}`,
          summary: 'Qe2 adds support to e5. The attack with h4, Nf1–h2–g4 follows.',
        },
        {
          id: 'kia-p3',
          title: 'vs ...b6 and ...Bb7',
          intro: 'Black fianchettoes on the queenside. Push e5 and attack the kingside.',
          line: `1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 c5 6. Nbd2 Nc6 7. e4 b6 8. Re1 Bb7 9. e5 Nd7 10. Nf1 {Nf1–h2–g4 or h4 and Bf4.}`,
          summary: 'e5 + Nf1 is the standard KIA attacking manoeuvre.',
        },
      ],
      quiz: [
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 b5', 'Gain space on the kingside.', 'e5', '9.e5 kicks the knight.'),
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 b5 9. e5 Nd7', 'Start the knight manoeuvre.', 'Nf1', '10.Nf1 → h2 or e3.'),
        mv('1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 b5 9. e5 Nd7 10. Nf1 a5', 'Launch the h-pawn.', 'h4', '11.h4 begins the attack.'),
        ch('evaluate', '1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 b5 9. e5 Nd7 10. Nf1 a5 11. h4', 'How would you describe this position?', ['A race: White attacks the king, Black the queenside', 'White is already winning', 'A quiet endgame', 'Black has a forced mate'], 0, 'Opposite-wing plans — whoever is faster wins.'),
        ch('plan', '1. Nf3 d5 2. g3 Nf6 3. Bg2 e6 4. O-O Be7 5. d3 O-O 6. Nbd2 c5 7. e4 Nc6 8. Re1 b5 9. e5 Nd7 10. Nf1 a5 11. h4 b4 12. Bf4', 'Which knight route joins the attack?', ['Nf1–h2–g4', 'Nf1–d2–b3', 'Nf3–d2–b1', 'Nf3–e1–c2'], 0, 'N1h2–g4 brings the knight towards Black’s king.'),
      ],
    },
  ],
};

export default kia;
