import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const london: Opening = {
  id: 'london',
  name: 'London System',
  side: 'white',
  group: '1.d4 openings',
  eco: 'D02',
  moves: '1. d4 d5 2. Bf4',
  difficulty: 1,
  summary:
    'A system you can play against almost anything: d4, Bf4, e3, Nf3, c3, Bd3, Nbd2. Low theory, solid structure and clear attacking plans.',
  ideas: [
    'Develop the dark-squared bishop outside the pawn chain before e3',
    'Pyramid structure: c3–d4–e3 is very hard to crack',
    'Ne5 + f4 gives a kingside attack (a "Stonewall" with an active bishop)',
    'Watch out for ...c5 and ...Qb6 hitting b2',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'lon-b1',
          title: 'The London setup',
          intro: 'Learn the basic move order and the ideal setup. You can play it almost on autopilot — but understanding why is key.',
          line: `1. d4 {Claim the centre.} d5 2. Bf4 {The London bishop: developed before e3 locks it in. [[f4b8]]} Nf6 3. e3 {Supports d4 and opens the f1-bishop.} e6
          4. Nf3 Bd6 {Black challenges our bishop.} 5. Bg3 {Keep the bishop: if ...Bxg3, hxg3 opens the h-file for our rook!} O-O 6. Bd3 c5
          7. c3 {The pyramid: c3, d4, e3. Rock solid.} Nc6 8. Nbd2 b6 9. Ne5 {A strong outpost. Next could come f4 and a kingside attack.}`,
          summary: 'London blueprint: d4, Bf4, e3, Nf3, Bd3, c3, Nbd2, then Ne5 or O-O. Retreat to g3 if attacked by ...Bd6.',
        },
        {
          id: 'lon-b2',
          title: 'Facing ...Bf5: trade the bishops',
          intro: 'If Black develops the light-squared bishop to f5, simply trade it off with Bd3.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 Bf5 {Black copies our idea.} 4. Bd3 {Challenge the active bishop.} Bxd3 5. Qxd3 {Our queen is well developed.} e6
          6. Nf3 c5 7. c3 Nc6 8. Nbd2 Bd6 9. Bxd6 {Trade off Black’s good bishop.} Qxd6 10. O-O {A solid, equal position; White plans e4 or Ne5.}`,
          summary: 'Against ...Bf5, Bd3 neutralises Black’s bishop. With Qxd3 White prepares the e4 break.',
        },
        {
          id: 'lon-b3',
          title: 'Against the fianchetto (...g6)',
          intro: 'If Black fianchettoes, keep the pyramid and castle — h3 gives the bishop a retreat.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 g6 {King’s Indian style.} 4. Nf3 Bg7 5. Be2 O-O 6. O-O c5 7. c3 Nc6 8. h3 {A home for the bishop on h2.}`,
          summary: 'Versus ...g6, a calm setup with Be2 and h3 keeps everything solid.',
        },
        {
          id: 'lon-b4',
          title: 'Qb3 against ...Bf5',
          intro: 'If Black develops ...Bf5 and ...c5, Qb3 hits b7 and the weakened queenside.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 c5 4. c3 Nc6 5. Nd2 Bf5 6. Ngf3 e6 7. Qb3 {The bishop left b7.} Qd7 8. Bb5 {Pin and pressure on c6.}`,
          summary: 'When the c8-bishop leaves, Qb3 and Bb5 put pressure on b7 and c6.',
        },
      ],
      quiz: [
        mv('1. d4 d5', 'Play the London bishop move.', 'Bf4', '2.Bf4 develops the bishop before e3.'),
        ch('idea', '1. d4 d5 2. Bf4 Nf6 3. e3', 'Why does White play Bf4 before e3?', ['So the bishop isn’t locked behind the e3 pawn', 'To prepare queenside castling', 'To attack the black queen', 'To protect the d4 pawn'], 0, 'After e3 the c1-bishop would be stuck — so it comes out first.'),
        mv('1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6', 'Black challenges the bishop. Keep it!', 'Bg3', '5.Bg3: if ...Bxg3 then hxg3 opens the h-file.'),
        mv('1. d4 d5 2. Bf4 Nf6 3. e3 Bf5', 'Trade off Black’s active bishop.', 'Bd3', '4.Bd3 challenges the f5-bishop.'),
        ch('plan', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 b6', 'What is the typical aggressive plan here?', ['Ne5 followed by f4', 'b4 and a4', 'Castle queenside and push c4', 'Retreat everything and wait'], 0, 'Ne5 + f4 builds a strong kingside attacking setup.'),
        ch('name', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3', 'Which pawn structure has White built?', ['The London pyramid c3–d4–e3', 'The Stonewall f4–e3–d4', 'The Maróczy bind', 'The hedgehog'], 0, 'c3, d4 and e3 make the London’s famous pyramid.'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'lon-i1',
          title: '...c5 and ...Qb6: defending b2',
          intro: 'Black’s most direct try: hit d4 and b2 with ...c5 and ...Qb6. Answer with Qb3!',
          line: `1. d4 d5 2. Bf4 c5 {Immediate pressure on d4.} 3. e3 Nc6 4. c3 Qb6 {Attacks b2 — our bishop left the queenside! ((b2))}
          5. Qb3 {Offer the queen trade: if ...Qxb3, axb3 opens the a-file for our rook.} c4 {Black gains space with tempo.}
          6. Qc2 Bf5? {Black challenges our queen — but this is a mistake.} 7. Qxf5! {Take the bishop. After 7...Qxb2 8.Qxd5 Qxa1 9.Qb5 Black's queen is trapped in the corner and White wins back more than the rook.} Qxb2 8. Qxd5 {Take the second pawn and centralise the queen; the c4-pawn and b7 are next.} Qxa1 9. Qb5 {Threatening Qxb7 and Bxc4; White's pieces dominate and Black's queen is stuck on a1.}`,
          summary: 'Versus ...Qb6, play Qb3. Don’t fear a queen trade — axb3 gives you the a-file. And if Black plays ...c4 and ...Bf5, Qxf5! wins material.',
        },
        {
          id: 'lon-i2',
          title: 'Opening the h-file',
          intro: 'When Black trades on g3, recapture towards the centre with the h-pawn — your rook on h1 springs to life.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 Bxg3
          9. hxg3 {The h-file is half-open: Rh1 is already pointing at h7! [[h1h7]]} h6 {Black defends h7 with care.} 10. Qc2 {Battery on the b1–h7 diagonal. [[c2h7]]} Qd6`,
          summary: 'After ...Bxg3 hxg3, keep your king in the centre or castle long — the open h-file plus Qc2/Bd3 battery is a real attacking weapon.',
        },
        {
          id: 'lon-i3',
          title: 'Meeting ...Nh5',
          intro: 'Black hunts the f4-bishop with ...Nh5. Retreat to g3 (or e5) and recapture towards the centre.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3 Nc6 6. Nbd2 Nh5 {Going after the bishop.} 7. Be5 {Provoke ...f6 first.} f6 8. Bg3 Nxg3 9. hxg3 {The h-file opens and e6 is weaker.}`,
          summary: 'Against ...Nh5, Be5 provokes ...f6 before retreating; hxg3 opens the h-file.',
        },
        {
          id: 'lon-i4',
          title: '...cxd4 exd4: the open e-file',
          intro: 'When Black exchanges on d4, recapture with the e-pawn for an active structure.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 c5 4. c3 Nc6 5. Nd2 cxd4 6. exd4 {Opens the e-file and frees the bishop on f1.} Bf5 7. Ngf3 e6 8. Qb3 Qd7 9. Bb5 {Queenside pressure.}`,
          summary: 'exd4 gives a reversed Caro-Kann Exchange structure with active White pieces.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Qb6', 'Defend b2 actively.', 'Qb3', '5.Qb3 meets the queen; axb3 would open the a-file.'),
        mv('1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Qb6 5. Qb3 c4', 'Your queen is attacked.', 'Qc2', '6.Qc2 keeps the queen on the b1–h7 diagonal.'),
        mv('1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 Bxg3', 'Recapture the best way.', 'hxg3', 'hxg3 opens the h-file for the rook.'),
        ch('idea', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 Bxg3 9. hxg3 h6 10. Qc2', 'What does Qc2 create?', ['A queen + bishop battery aimed at h7', 'Protection of b2 only', 'A threat to castle queenside next', 'A pin on the d5 pawn'], 0, 'Qc2 + Bd3 line up on h7, combined with the h-file rook.'),
        ch('mistake', '1. d4 d5 2. Bf4 c5 3. e3 Nc6 4. c3 Qb6 5. Nf3', 'What does Black win after 5.Nf3?', ['The b2 pawn: 5...Qxb2', 'A knight with ...c4', 'Nothing, 5.Nf3 is best', 'The f4 bishop with ...e5'], 0, 'With the bishop gone from c1, b2 is loose. 5.Qb3 or 5.Qc2/5.Qc1 are needed.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'lon-a1',
          title: 'The Ne5 + f4 attacking setup',
          intro: 'An aggressive London: with Nd2 first, White keeps f3 free and builds a Stonewall-style attack with Ne5 and f4.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2 {Flexible: the g1-knight can go to f3 or the f-pawn can advance.} c5 5. c3 Nc6
          6. Ngf3 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7 10. f4 {The Ne5 is now rock-solid. Plans: Qf3, g4, Rf3–h3. [[f4f5]]}`,
          summary: 'Ne5 supported by f4 is the London’s attacking engine. Combine with Qf3/Qh5 and a rook lift.',
        },
        {
          id: 'lon-a2',
          title: 'The Jobava idea: 3.Nc3',
          intro: 'An aggressive alternative: Nc3 instead of c3, often with long castling and a quick e4.',
          line: `1. d4 d5 2. Bf4 Nf6 3. Nc3 {The Jobava London: c2-pawn stays home, e4 is possible.} e6 4. Nb5! {The point of Nc3: the knight jumps at c7. (4.e3 Bb4 5.Bd3 c5 is comfortable for Black.)} Na6 {The only easy way to cover c7.}
          5. e3 {Open the f1-bishop: now Bxa6 is a threat, wrecking Black's pawns.} c6 {Kicks the knight, but Black's a6-knight is badly placed.} 6. Nc3 {The knight goes back; it has done its job.} Bb4 7. Bxa6! {Take the a6-knight before it reaches c7: Black's queenside pawns are wrecked.} bxa6 8. Nge2 {Develop and protect c3; Black has the bishop pair but weak pawns on a6, a7 and c6.}`,
          summary: 'Jobava: Nc3 then Nb5 hits c7. If Black covers with ...Na6, Bxa6 wrecks the queenside pawns.',
        },
        {
          id: 'lon-a3',
          title: 'Against ...Nc6 and ...Bg4',
          intro: 'Black pins the f3-knight. Use c4 and Qb3 to hit b7 and d5.',
          line: `1. d4 d5 2. Bf4 Nc6 3. e3 Nf6 4. Nf3 Bg4 5. c4 {Pressure on d5.} e6 6. Nc3 Bb4 7. Qb3 {Hitting b7 and b4.}`,
          summary: 'Versus ...Bg4 setups, c4 and Qb3 exploit the absence of the c8-bishop on the queenside.',
        },
        {
          id: 'lon-a4',
          title: 'Ne5 with ...Qe7 setups',
          intro: 'Black prepares ...e5 with ...Qe7. Occupy e5 first.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Nbd2 Qe7 {Preparing ...e5.} 9. Ne5 {Take the square first.}`,
          summary: 'Ne5 stops ...e5 and starts the kingside play.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2 c5 5. c3 Nc6 6. Ngf3 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7', 'Support the knight and prepare an attack.', 'f4', '10.f4 cements the e5-knight.'),
        mv('1. d4 d5 2. Bf4 Nf6 3. Nc3 e6 4. e3 Bb4 5. Bd3 c5', 'The c3-knight is pinned and d4 is under fire. Find the accurate reply.', 'dxc5', '6.dxc5! clears the tension: d4 can no longer be hit, and after ...Nbd7, Nf3 and ...Nxc5 White develops and castles normally. The natural 6.a3? runs into ...Bxc3+ 7.bxc3 Qa5!, pinning c3 so White must play Kf1.'),
        ch('evaluate', '1. d4 d5 2. Bf4 Nf6 3. Nc3 e6 4. Nb5 Na6 5. e3 c6 6. Nc3 Bb4 7. Bxa6 bxa6', 'How do you assess the trade-off?', ['Balanced: Black has the two bishops, but wrecked queenside pawns', 'Black is winning — two bishops', 'White is winning a piece', 'White is lost — the c3-knight is pinned'], 0, 'Bishop pair versus structure — a typical dynamic balance.'),
        ch('plan', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2 c5 5. c3 Nc6 6. Ngf3 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7 10. f4', 'Which is a typical follow-up attacking plan?', ['Qf3 and a rook lift via f3 to h3', 'a4–a5 on the queenside', 'Bc2–a4 to trade bishops', 'e4 immediately without preparation'], 0, 'Qf3, O-O and Rf3–h3 (or g4–g5) is the typical attacking scheme.'),
        ch('idea', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2', 'Why put the knight on d2 before f3?', ['Keep the f-pawn free to advance to f4', 'To protect c4', 'To trap the black queen', 'It’s the only legal move'], 0, 'If the knight goes f3 later, f4 is still possible after Ne5.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'lon-p1',
          title: 'Pawn storm with h4',
          intro: 'Modern London players often throw the h-pawn forward to gain space and attack Black’s castled king.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Ngf3 b6 9. Qe2 {Keeps castling options open.} Bb7
          10. Ne5 Ne7 {Black prepares ...Nf5 to hit our bishop.} 11. h4 {The h-pawn joins the attack and gives the bishop the h2 square. If ...Nf5, Bh2.}`,
          summary: 'h4 gains space, supports Ng5/h5 ideas and keeps the dark-squared bishop safe. Delay castling to keep the attack flexible.',
        },
        {
          id: 'lon-p2',
          title: 'Keeping the bishop: Bf2',
          intro: 'Against ...Ne7–f5 hunting the g3-bishop, the bishop can drop back to f2 after f4.',
          line: `1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7
          10. f4 Ne7 {Heading for f5 to eliminate the bishop.} 11. O-O Nf5 12. Bf2 {The bishop hides on f2 and keeps defending d4 and e3.}`,
          summary: 'Know your bishop retreats: g3 → h2 (after h4) or g3 → f2 (after f4) to avoid ...Nxg3.',
        },
        {
          id: 'lon-p3',
          title: 'Nh4 hunting the bishop',
          intro: 'After ...cxd4 exd4 and ...Bf5, win the bishop pair with Nh4.',
          line: `1. d4 d5 2. Bf4 Nf6 3. Nf3 c5 4. e3 Nc6 5. Nbd2 cxd4 6. exd4 Bf5 7. c3 e6 8. Qb3 Qc8 9. Nh4 {Win the bishop pair.}`,
          summary: 'Nh4 is the standard way to grab the bishop pair when Black’s bishop is on f5.',
        },
      ],
      quiz: [
        mv('1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Ngf3 b6 9. Qe2 Bb7 10. Ne5 Ne7', 'Play the aggressive pawn move.', 'h4', '11.h4 gains space and prepares Bh2.'),
        mv('1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7 10. f4 Ne7 11. O-O Nf5', 'Save the bishop.', 'Bf2', '12.Bf2 keeps the bishop.'),
        ch('idea', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nd2 Bd6 5. Bg3 O-O 6. Bd3 c5 7. c3 Nc6 8. Ngf3 b6 9. Qe2', 'Why play Qe2 rather than castling?', ['Keeps both castling options and prepares e4 or a kingside attack', 'Prepares Qb5', 'Defends the a2 pawn', 'It blocks the e-file for Black’s rook'], 0, 'Flexibility: White may castle long and attack with h4–h5.'),
        ch('plan', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7 10. f4', 'Which black piece manoeuvre is most annoying for White here?', ['...Ne7–f5 to hit the g3-bishop', '...Qd8–a5', '...Ra8–a7', '...Kg8–h8'], 0, '...Ne7–f5 targets the bishop and e3.'),
        ch('evaluate', '1. d4 d5 2. Bf4 Nf6 3. e3 e6 4. Nf3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. Bg3 O-O 8. Bd3 b6 9. Ne5 Bb7 10. f4', 'Evaluate this position.', ['Roughly equal with attacking chances for White', 'White is winning by force', 'Black is winning', 'Dead draw'], 0, 'Objectively balanced, but White has the easier attacking plan.'),
      ],
    },
  ],
};

export default london;
