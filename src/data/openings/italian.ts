import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const italian: Opening = {
  id: 'italian',
  name: 'Italian Game',
  side: 'white',
  group: '1.e4 openings',
  eco: 'C50–C54',
  moves: '1. e4 e5 2. Nf3 Nc6 3. Bc4',
  difficulty: 1,
  summary:
    'One of the oldest openings. White develops fast, aims the bishop at f7 and builds a flexible centre with c3 and d3/d4. Perfect for learning classical principles and dangerous at every level.',
  ideas: [
    'Bishop on c4 targets f7, the weakest square near Black’s king',
    'c3 prepares the d4 break to build a big centre',
    'Slow plans: d3, Re1, Nbd2–f1–g3 and a4',
    'Watch for tactics on f7 and the Ng5 jump',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'ita-b1',
          title: 'Giuoco Piano: develop and castle',
          intro: 'The "quiet game". We follow the golden rules: centre, develop, castle — and set up the c3 + d4 plan.',
          line: `1. e4 {Grab the centre and open lines for the queen and bishop. ((e4))} e5 {Black stakes a claim in the centre too.}
          2. Nf3 {Develop with tempo: the knight attacks e5. [[f3e5]]} Nc6 {The most natural defence of e5.}
          3. Bc4 {The Italian bishop! It points straight at f7, defended only by the king. [[c4f7]]} Bc5 {Black mirrors us, eyeing f2.}
          4. c3 {Prepares d4, building a strong pawn centre. [[c3d4]]} Nf6 {Develops and counter-attacks e4.}
          5. d3 {The modern, solid approach (Giuoco Pianissimo): e4 is safe and we keep d4 in reserve.} d6
          6. O-O {King to safety — always a priority.} O-O
          7. Re1 {The rook supports e4 and a later d4.} a6 {Black prepares ...Ba7 so the bishop can't be hit by d4 or b4.}
          8. Bb3 {Retreat in advance, avoiding ...b5 or ...Na5 with gain of time.} Ba7
          9. h3 {Stops ...Bg4 pinning our knight. A typical useful waiting move.}`,
          summary: 'Develop knights before bishops, castle early, and prepare d4 with c3. Small moves like h3 and Bb3 avoid annoying pins and tempo-gains.',
        },
        {
          id: 'ita-b2',
          title: 'Two Knights: the calm 4.d3',
          intro: 'If Black answers 3.Bc4 with 3...Nf6 attacking e4, the simplest reply is 4.d3, protecting the pawn and keeping a rich position.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 {The Two Knights Defence: Black attacks e4 immediately. ((e4))}
          4. d3 {Calm and solid: e4 is protected, the c1-bishop is free.} Be7 {A modest but sturdy setup.}
          5. O-O O-O 6. Re1 d6 7. c3 {Our standard: c3 gives the bishop a retreat on c2 and prepares d4.} Na5 {Black chases our best bishop.}
          8. Bb5 {Keep the bishop alive; it will go to a4 and c2.} a6 9. Ba4 b5 10. Bc2 {Safely tucked away, still aiming at the kingside. [[c2h7]]} c5
          11. Nbd2 {The knight heads for f1 and g3, a typical Italian manoeuvre.}`,
          summary: 'Against ...Nf6, 4.d3 is the safest choice. Keep your light-squared bishop with c3 → Bc2 when Black hunts it with ...Na5.',
        },
        {
          id: 'ita-b3',
          title: 'Hungarian Defence (3...Be7)',
          intro: 'A passive reply. Take the centre with d4 and develop freely.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7 {Solid but passive.} 4. d4 {Open the centre while Black is cramped.} exd4 5. Nxd4 d6 6. O-O Nf6
          7. Nc3 O-O 8. h3 {Stop ...Bg4 and ...Ng4. White has more space and freer pieces.}`,
          summary: 'Against 3...Be7, d4! grabs the centre. More space = easier play.',
        },
        {
          id: 'ita-b4',
          title: 'Traxler (4...Bc5): take on f7',
          intro: 'Black ignores Ng5 and counter-attacks f2. Bxf7+ is the safest answer.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 Bc5 {The wild Traxler.} 5. Bxf7+ {Grab material with check.} Ke7 6. Bd5 {The bishop retreats to a safe central square.} Rf8 7. O-O d6 8. c3 {Black’s king is stuck in the centre.}`,
          summary: 'Against the Traxler, Bxf7+ and Bd5 keep an extra pawn and a safer king.',
        },
      ],
      quiz: [
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bc4', 'Why is the bishop so well placed on c4?', ['It attacks f7, defended only by the king', 'It prepares queenside castling', 'It defends the e4 pawn', 'It stops ...d5 forever'], 0, 'The bishop eyes f7 — the weakest point in Black’s camp at the start of the game.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5', 'Play the move that prepares a big centre with d4.', 'c3', 'c3 supports the d4 push and gives the bishop a retreat square on c2.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6', 'Black attacks e4. Choose the calm, solid reply.', 'd3', '4.d3 protects e4 and opens the c1-bishop. (4.Ng5 is the sharp alternative.)'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O 7. Re1 a6 8. Bb3 Ba7', 'What does h3 achieve here?', ['Prevents ...Bg4 pinning the f3-knight', 'Prepares g4 and a pawn storm right now', 'Creates luft so the rook can lift', 'Attacks the a7-bishop'], 0, 'h3 is a prophylactic move: no ...Bg4 pin on our knight.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O 6. Re1 d6 7. c3 Na5', 'The knight attacks your bishop. Keep it on the board!', ['Bb5', 'Bb3'], 'Bb5 (heading to a4 and c2) or Bb3 both keep the bishop. Don’t let it be traded for a knight.'),
        ch('name', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5', 'Which opening is this?', ['Giuoco Piano', 'Ruy Lopez', 'Scotch Game', 'Petrov Defence'], 0, 'With both bishops on c4/c5 it is the Giuoco Piano — "the quiet game".'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'ita-i1',
          title: 'Fried Liver: punish 5...Nxd5?',
          intro: 'Against the Two Knights, 4.Ng5 attacks f7 again. If Black recaptures on d5 with the knight, a famous sacrifice tears Black apart.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 {Double attack on f7 with knight and bishop! [[g5f7]] [[c4f7]]} d5 {Best: block the bishop’s diagonal.}
          5. exd5 Nxd5? {Natural but risky. 5...Na5 is the main line.}
          6. Nxf7! {The Fried Liver sacrifice: the knight takes on f7 and forks queen and rook.} Kxf7
          7. Qf3+ {Check — and the d5-knight is pinned to nothing but attacked twice.} Ke6 {The only way to keep the knight.}
          8. Nc3 {Bring the reserves: d5 is attacked three times. The black king stands in the middle of the board.} Ncb4 {Black defends d5 and eyes c2.}
          9. Bb3! {Calm: the bishop keeps its eye on d5 and c2 is covered by the queen's diagonal. (The old 9.a3 Nxc2+ 10.Kd1 Nxa1 11.Nxd5 is not as strong as it looks.)} c6 {Black props up d5.} 10. a3 {Now kick the b4-knight: d5 will soon fall and Black's king is still in the middle.}`,
          summary: 'After 4.Ng5 d5 5.exd5, 5...Nxd5? allows 6.Nxf7! with a crushing attack on the exposed king. Know it — club players fall for it all the time.',
        },
        {
          id: 'ita-i2',
          title: 'Two Knights main line: 5...Na5',
          intro: 'Strong players answer 5.exd5 with 5...Na5, sacrificing a pawn for quick development. Learn how to keep the extra pawn safely.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 {Attacks our bishop and gives a pawn for activity.}
          6. Bb5+ {Check with tempo.} c6 7. dxc6 bxc6 8. Be2 {The bishop retreats safely. We are a pawn up.} h6 {Kicks the g5-knight.}
          9. Nf3 e4 {Black gains space and chases the knight again.} 10. Ne5 {The knight finds an active square in the centre.} Bd6
          11. d4 {Supports the e5-knight.} exd3 {En passant capture!} 12. Nxd3 Qc7 {Black has lots of activity for the pawn.}
          13. b3 {Plan: Bb2, Nc3/ Nd2 and castle. White is solid and a pawn up.} O-O 14. Bb2`,
          summary: 'In the 5...Na5 line White keeps a pawn but must defend accurately. Bb5+ → Be2, Nf3–e5 and a quick b3/Bb2 are the key ideas.',
        },
        {
          id: 'ita-i3',
          title: 'Punishing 3...Nd4',
          intro: 'The "Blackburne Shilling" trap: don’t take e5! Trade knights and use your lead in development.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 {A trap: 4.Nxe5? Qg5! is dangerous.} 4. Nxd4 {Simply trade.} exd4 5. c3 {Open lines for development.} dxc3 6. Nxc3 d6
          7. d4 Nf6 8. O-O Be7 9. Qd3 O-O 10. Bf4 {A big centre and a clear lead in development.}`,
          summary: 'Never grab e5 after ...Nd4. Nxd4 and c3 leave White with a strong centre.',
        },
        {
          id: 'ita-i4',
          title: 'Giuoco Piano: 4.c3 Qe7',
          intro: 'An old defence: Black protects e5 with the queen. Build the centre with d4.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Qe7 {Holds e5.} 5. d4 Bb6 6. O-O Nf6 7. Re1 d6 8. h3 O-O 9. a4 {Gain queenside space; a5 traps ideas against the b6-bishop.} a6`,
          summary: 'Against 4...Qe7, d4, Re1, h3 and a4 give White a lasting space edge.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5', 'Black just recaptured with the knight. Strike!', ['Nxf7', 'd4'], '6.Nxf7! is the Fried Liver. 6.d4 (the Lolli attack) is also very strong.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6', 'Play the aggressive move that attacks f7 a second time.', 'Ng5', '4.Ng5 doubles the pressure on f7.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5', 'Your bishop is attacked. What’s the main line?', 'Bb5+', '6.Bb5+ gains a tempo before the bishop drops back.'),
        ch('evaluate', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. Nxf7 Kxf7 7. Qf3+ Ke6 8. Nc3', 'How would you assess this position?', ['White has a dangerous attack despite being a piece down', 'Black is winning — a full piece up', 'Totally equal and quiet', 'White is lost because of ...Qh4'], 0, 'Objectively Black can survive with perfect play, but in practice the exposed king gives White a huge attack.'),
        ch('mistake', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5', 'Which Black move gave White the Fried Liver?', ['5...Nxd5', '3...Nf6', '4...d5', '2...Nc6'], 0, '5...Nxd5 leaves f7 too weak. 5...Na5 is the main line.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Na5 6. Bb5+ c6 7. dxc6 bxc6 8. Be2 h6 9. Nf3 e4', 'Where should the attacked f3-knight go?', ['e5 — an active central post', 'g1 — back home', 'h4 — the rim', 'd4 — blocking the d-pawn'], 0, '10.Ne5 is the main move: active and central.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'ita-a1',
          title: 'The Evans Gambit',
          intro: 'Kasparov’s surprise weapon: sacrifice the b-pawn to gain time for c3 and d4 and a lightning attack.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 {The Evans Gambit! A pawn to deflect the bishop. [[b4c5]]} Bxb4 {Accepting is the principled reply.}
          5. c3 {With tempo: the bishop must move again, and d4 is coming.} Ba5 6. d4 {A huge centre and open lines.} exd4
          7. O-O {Development first — White is happy to give more pawns for an attack.} Nge7 {A solid modern defence, preparing ...d5.}
          8. cxd4 d5 {Black returns material to free the position.} 9. exd5 Nxd5 10. Ba3 {The bishop stops Black castling kingside! ((f8))}`,
          summary: 'Evans Gambit: b4 → c3 → d4 with tempo. Typical tricks: Ba3 to keep the king in the centre, Qb3 hitting f7.',
        },
        {
          id: 'ita-a2',
          title: 'Giuoco Piano: the open centre with 5.d4',
          intro: 'The classical main line: White plays d4 immediately and gets an open centre. Learn how to handle the ...Bb4+ check.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 {Straight into the centre.} exd4 6. cxd4 {An ideal pawn duo on d4 and e4.} Bb4+ {Black must hit the centre before it rolls forward.}
          7. Bd2 {The safe block. (7.Nc3 leads to the wild Møller Attack.)} Bxd2+ 8. Nbxd2 d5 {Black has to break up the centre now.}
          9. exd5 Nxd5 10. Qb3 {Pressure on d5 and b7.} Nce7 {Defends d5.} 11. O-O O-O 12. Rfe1 {The isolated d-pawn gives White activity; rooks go to e1 and c1.} c6`,
          summary: 'After 5.d4 exd4 6.cxd4 Bb4+ 7.Bd2, White gets an isolated d-pawn but very active pieces. Qb3 and Rfe1 are typical.',
        },
        {
          id: 'ita-a3',
          title: 'Two Knights 4.d3: meeting ...d5',
          intro: 'If Black breaks with ...d5 early, keep pieces active and pressure e5.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 d5 {Black opens the centre.} 5. exd5 Nxd5 6. O-O Be7 7. Re1 Bg4 8. h3 Bh5 9. Nbd2 {Next Ne4 and Bb3; the e5-pawn is the target.}`,
          summary: 'After ...d5 in the 4.d3 line, Re1 and Nbd2–e4 put pressure on e5.',
        },
        {
          id: 'ita-a4',
          title: 'The Légal trap',
          intro: 'A classic pattern: if Black pins your knight too early, a queen “sacrifice” mates.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 d6 4. Nc3 Bg4 5. h3 Bh5? {Keeping the pin is a blunder.} 6. Nxe5! {Ignore the pin!} Bxd1 7. Bxf7+ Ke7 8. Nd5# {Légal’s mate with three minor pieces.}`,
          summary: 'An early pin isn’t always real: Nxe5 and Bxf7+ can mate. If Black takes the knight instead, you simply win a pawn.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5', 'Play the Evans Gambit.', 'b4', '4.b4! gives a pawn to gain time for c3 and d4.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4', 'Continue the gambit with tempo.', 'c3', '5.c3 attacks the bishop and prepares d4.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 exd4 7. O-O Nge7 8. cxd4 d5 9. exd5 Nxd5', 'Find the move that keeps Black’s king in the centre.', 'Ba3', '10.Ba3 controls f8 so Black can’t castle short.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+', 'Block the check the safe way.', 'Bd2', '7.Bd2 is solid. 7.Nc3 is the gambit-style Møller Attack.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2', 'What must Black do now?', ['Strike with ...d5 to break the centre', 'Play ...h6 and wait', 'Castle long', 'Play ...Qe7 and ...Kf8'], 0, 'If Black waits, e5 and d5 will crush. 8...d5! is necessary.'),
        ch('idea', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4', 'What does White get for the pawn in the Evans Gambit?', ['Time to build a centre with c3 and d4', 'An extra piece', 'A won endgame', 'Queenside castling rights'], 0, 'The gambit buys tempi for c3 and d4 and rapid development.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'ita-p1',
          title: 'Modern Pianissimo: a4 and the knight tour',
          intro: 'The top-level Italian: slow manoeuvring. White gains queenside space with a4 and reroutes the b1-knight to g3.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O a6 7. a4 {Space on the queenside; stops ...b5.} O-O
          8. Re1 Ba7 9. h3 h6 10. Nbd2 Re8 11. Nf1 {The classic route: d2 → f1 → g3. [[f1g3]]} Be6 {Offers a trade of the light-squared bishops.}
          12. Bxe6 {White accepts; Black gets a semi-open f-file but slight weaknesses.} Rxe6 13. Ng3 {The knight eyes f5 and h5. Next: Be3 or d4.}`,
          summary: 'Top players use a4, h3, Nbd2–f1–g3 and keep d4 as a later break. Patience is the key weapon.',
        },
        {
          id: 'ita-p2',
          title: 'The Møller Attack',
          intro: 'A razor-sharp sideline after 6...Bb4+: White sacrifices material to open lines against the black king.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Nc3 {The Møller: White gives up e4.} Nxe4
          8. O-O {Development first!} Bxc3 9. d5 {The key idea: the pawn hits c6 and opens the e-file.} Bf6 10. Re1 Ne7 11. Rxe4 d6
          12. Bg5 {Trade the defender of the dark squares.} Bxg5 13. Nxg5 O-O 14. Nxh7! {A thematic sacrifice.} Kxh7
          15. Rh4+ {Check with the rook first! (15.Qh5+? Kg8 16.Rh4 f5! is good for Black.)} Kg8 16. Qh5 {Threatening Qh7#. Black must play 16...f6, when 17.g4 leads to a perpetual check, or 16...f5 with a messy fight. The Møller is a sharp gamble: objectively about equal.}`,
          summary: 'The Møller is a high-risk weapon. Its core ideas — d5, Re1xe4, Bg5 and Nxh7 — are worth knowing even if you prefer quiet lines.',
        },
        {
          id: 'ita-p3',
          title: 'Giuoco Piano: 6.e5',
          intro: 'Instead of 6.cxd4 Bb4+, push e5 and fight for space.',
          line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. e5 {Gain space with tempo.} d5 {Best: counter-attack the bishop.} 7. Bb5 Ne4 8. cxd4 Bb6 9. Nc3 O-O 10. Be3 {A strong centre and easy development.}`,
          summary: '6.e5 d5 7.Bb5 Ne4 8.cxd4 gives White a big centre for the endgame and middlegame.',
        },
      ],
      quiz: [
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O a6', 'Gain queenside space and stop ...b5.', 'a4', '7.a4 is the modern approach.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O a6 7. a4 O-O 8. Re1 Ba7 9. h3 h6 10. Nbd2 Re8', 'Continue the knight’s journey to the kingside.', 'Nf1', 'Nf1 → g3 is the standard manoeuvre.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Nc3 Nxe4 8. O-O Bxc3', 'Find the key Møller move.', 'd5', '9.d5! opens lines and hits the c6-knight.'),
        mv('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Nc3 Nxe4 8. O-O Bxc3 9. d5 Bf6 10. Re1 Ne7 11. Rxe4 d6 12. Bg5 Bxg5 13. Nxg5 O-O', 'Black just castled. Sacrifice!', 'Nxh7', '14.Nxh7! Kxh7 15.Qh5+ Kg8 16.Rh4 gives a ferocious attack.'),
        ch('plan', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O a6 7. a4 O-O 8. Re1 Ba7 9. h3 h6 10. Nbd2 Re8 11. Nf1 Be6 12. Bxe6 Rxe6 13. Ng3', 'Which central break is White preparing in this slow line?', ['d3–d4', 'f2–f4 immediately', 'b2–b4–b5', 'e4–e5'], 0, 'After full development, d4 is the natural central break.'),
        ch('evaluate', '1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O a6 7. a4 O-O 8. Re1 Ba7 9. h3 h6', 'Evaluate this Pianissimo position.', ['Roughly equal, rich in play', 'White is winning', 'Black is winning', 'Forced draw'], 0, 'The Pianissimo is balanced — the better manoeuvrer usually wins.'),
      ],
    },
  ],
};

export default italian;
