import type { Opening } from '../schema';
import { ch, mv } from '../helpers';

const caroKann: Opening = {
  id: 'caro-kann',
  name: 'Caro-Kann Defence',
  side: 'black',
  group: 'vs 1.e4',
  eco: 'B10–B19',
  moves: '1. e4 c6',
  difficulty: 1,
  summary:
    'Ultra-solid: Black supports ...d5 with ...c6 and develops the light-squared bishop before ...e6. Great for players who like sound structures and good endgames.',
  ideas: [
    '...c6 + ...d5 — challenge e4 without blocking the c8-bishop',
    'Develop the bishop to f5 or g4 before ...e6',
    'In the Classical: ...Bf5–g6, ...Nd7, ...e6, ...Ngf6',
    'Strike with ...c5 against the Advance Variation',
  ],
  levels: [
    {
      tier: 'beginner',
      lessons: [
        {
          id: 'ck-b1',
          title: 'Classical Variation',
          intro: 'The main line: develop the bishop to f5 and build an unbreakable structure.',
          line: `1. e4 c6 {Prepares ...d5.} 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 {The bishop escapes before ...e6.} 5. Ng3 Bg6 6. h4 h6 {Keep a retreat on h7.}
          7. Nf3 Nd7 {Stops Ne5.} 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6 11. Bd2 Ngf6 12. O-O-O Be7 {Solid and safe.}`,
          summary: 'Classical Caro: ...Bf5–g6–h7, ...Nd7, ...e6, ...Ngf6, ...Be7. Very solid.',
        },
        {
          id: 'ck-b2',
          title: 'Advance Variation',
          intro: 'Against 3.e5, develop the bishop to f5 and strike with ...c5.',
          line: `1. e4 c6 2. d4 d5 3. e5 Bf5 {The bishop gets out first.} 4. Nf3 e6 5. Be2 c5 {Hit the chain.} 6. Be3 Nd7 7. O-O Ne7 8. c3 Nc6 {Pressure on d4.}`,
          summary: 'Versus the Advance: ...Bf5, ...e6, ...c5, ...Nd7, ...Ne7–c6.',
        },
        {
          id: 'ck-b3',
          title: 'Fantasy Variation (3.f3)',
          intro: 'White supports e4 with f3. Take on e4 and strike with ...e5.',
          line: `1. e4 c6 2. d4 d5 3. f3 {The Fantasy.} dxe4 4. fxe4 e5 {Hit the centre at once.} 5. Nf3 exd4 6. Bc4 Be7 7. O-O Nf6 {Black is solid and White’s centre is gone.}`,
          summary: 'Versus 3.f3: ...dxe4 and ...e5 dissolve White’s centre.',
        },
        {
          id: 'ck-b4',
          title: 'vs 2.Nf3 d5 3.d3',
          intro: 'A King’s Indian Attack setup. Develop the bishop to g4 and play ...e6.',
          line: `1. e4 c6 2. Nf3 d5 3. d3 Bg4 {Pin before ...e6.} 4. Nbd2 e6 5. g3 Nf6 6. Bg2 Be7 7. O-O O-O 8. h3 Bh5 {Solid and comfortable.}`,
          summary: 'Against 2.Nf3 + 3.d3: ...Bg4, ...e6, ...Nf6, ...Be7 — solid development.',
        },
      ],
      quiz: [
        mv('1. e4', 'Play the Caro-Kann.', 'c6', '1...c6.'),
        mv('1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4', 'Develop the bishop.', 'Bf5', '4...Bf5.'),
        mv('1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3', 'Retreat the bishop.', 'Bg6', '5...Bg6.'),
        mv('1. e4 c6 2. d4 d5 3. e5', 'Develop the bishop before ...e6.', 'Bf5', '3...Bf5.'),
        ch('idea', '1. e4 c6 2. d4 d5', 'Why ...c6 instead of ...e6?', ['It supports ...d5 without blocking the c8-bishop', 'It prepares ...Qa5+', 'It attacks e4', 'It prepares ...b5'], 0, 'The light-squared bishop stays free.'),
        ch('mistake', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Qe2 Ngf6', 'What did Black miss?', ['6.Nd6# is checkmate', 'Nothing — fine', '6.Qb5 wins', '6.Bg5 wins the queen'], 0, 'The e7-pawn blocks the king: Nd6 is smothered mate!'),
      ],
    },
    {
      tier: 'intermediate',
      lessons: [
        {
          id: 'ck-i1',
          title: 'Panov Attack',
          intro: 'White plays c4 to create an isolated d-pawn position.',
          line: `1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 {The Panov.} Nf6 5. Nc3 e6 6. Nf3 Be7 7. cxd5 Nxd5 8. Bd3 Nc6 9. O-O O-O 10. Re1 Bf6 {Black blockades d4 and pressures it.}`,
          summary: 'Panov: blockade d5, pressure d4 and aim for an endgame.',
        },
        {
          id: 'ck-i2',
          title: 'Exchange Variation',
          intro: 'Quiet but tricky — the bishop goes to g4 and the queen to d7.',
          line: `1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7 8. Nd2 e6 9. Ngf3 Bh5`,
          summary: 'Exchange Caro: ...Nc6, ...Nf6, ...Bg4, ...Qd7, ...e6. Minority attack ...b5–b4 is possible.',
        },
        {
          id: 'ck-i3',
          title: 'Advance: 4.Nc3 e6 5.g4',
          intro: 'The aggressive Bayonet-style Advance. Hit the centre with ...c5 at once.',
          line: `1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nc3 e6 5. g4 Bg6 6. Nge2 c5 {Counterplay in the centre.} 7. h4 h6 8. Be3 Nc6 9. dxc5`,
          summary: 'Against g4, ...Bg6, ...c5 and ...Nc6 strike back in the centre.',
        },
        {
          id: 'ck-i4',
          title: 'Exchange: 4.Nf3',
          intro: 'The quiet Exchange. Develop with ...Nc6, ...Nf6 and ...Bg4.',
          line: `1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Nf3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Nbd2 e6 8. Qb3 Qc8! {Protect b7 with the queen. With the knight already on f3, 8...Qd7? runs into 9.Ne5!, hitting the queen and the g4-bishop.} 9. Be2 Nh5 {Chase the f4-bishop.} 10. Be3 Bd6 {Develop and aim at h2; Black is fully equal.}`,
          summary: 'In the 4.Nf3 Exchange, ...Bg4 and ...Bd6 solve Black’s piece problems. Meet Qb3 with ...Qc8 (not ...Qd7, which allows Ne5).',
        },
      ],
      quiz: [
        mv('1. e4 c6 2. d4 d5 3. exd5', 'Recapture.', 'cxd5', '3...cxd5.'),
        mv('1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4', 'Develop and hit d5.', 'Nf6', '4...Nf6.'),
        mv('1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3', 'Defend b7.', 'Qd7', '7...Qd7.'),
        ch('plan', '1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 e6 6. Nf3 Be7 7. cxd5 Nxd5 8. Bd3 Nc6 9. O-O O-O 10. Re1', 'Black’s plan against the IQP?', ['Blockade on d5 and pressure d4', 'Push ...e5', 'Attack with ...g5', 'Trade off d5 knight'], 0, 'Classic IQP strategy.'),
        ch('name', '1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4', 'Name this line.', ['Panov Attack', 'Exchange Variation', 'Advance Variation', 'Fantasy Variation'], 0, '4.c4 is the Panov.'),
      ],
    },
    {
      tier: 'advanced',
      lessons: [
        {
          id: 'ck-a1',
          title: 'Karpov Variation (4...Nd7)',
          intro: 'Black prepares ...Ngf6 without allowing doubled pawns. Watch for the Ng5 and Nd6 tricks.',
          line: `1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Ng5 {Targeting f7 and e6.} Ngf6 6. Bd3 e6 7. N1f3 Bd6 8. Qe2 h6 9. Ne4 Nxe4 10. Qxe4 Qc7`,
          summary: 'Karpov: ...Nd7, ...Ngf6, ...e6, ...Bd6, ...h6.',
        },
        {
          id: 'ck-a2',
          title: 'Two Knights Variation',
          intro: 'Against 2.Nc3 and 3.Nf3, the simple 3...dxe4 gives Black a solid position.',
          line: `1. e4 c6 2. Nc3 d5 3. Nf3 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 {Fast development and a solid kingside.} 6. d4 Bd6 7. Bd3 O-O 8. O-O Re8`,
          summary: 'The ...exf6 structure gives quick development and an open e-file.',
        },
        {
          id: 'ck-a3',
          title: 'Advance: 3...c5 4.c3 Nc6',
          intro: 'The Botvinnik–Carls line: strike d4 at once with ...c5.',
          line: `1. e4 c6 2. d4 d5 3. e5 c5 {Immediate counter-attack.} 4. c3 Nc6 5. Nf3 Bg4 6. Be2 e6 7. O-O Nge7 8. Na3 cxd4 9. cxd4 Nf5 {Pressure on d4.}`,
          summary: '3...c5 4.c3 Nc6: like a French Advance with the c8-bishop already out.',
        },
        {
          id: 'ck-a4',
          title: 'vs 2.c4 (Accelerated Panov)',
          intro: 'White plays c4 before d4. Recapture and develop actively.',
          line: `1. e4 c6 2. c4 d5 3. exd5 cxd5 4. cxd5 Nf6 5. Nc3 Nxd5 6. Nf3 Nc6 7. Bb5 e6 8. O-O Be7 9. d4 O-O`,
          summary: 'Versus 2.c4, ...d5 and ...Nxd5 lead to a comfortable IQP position for White to prove.',
        },
      ],
      quiz: [
        mv('1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4', 'Play the Karpov Variation.', 'Nd7', '4...Nd7.'),
        mv('1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Ng5', 'Develop safely.', 'Ngf6', '5...Ngf6. (5...h6?? 6.Ne6! wins.)'),
        mv('1. e4 c6 2. Nc3 d5 3. Nf3 dxe4 4. Nxe4 Nf6 5. Nxf6+', 'Recapture.', ['exf6', 'gxf6'], '5...exf6 is the solid choice.'),
        ch('mistake', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Ng5 h6', 'What punishes 5...h6?', ['6.Ne6!', '6.Nf3', '6.Bc4', '6.Qh5'], 0, '6.Ne6! attacks the queen; if ...fxe6, Qh5+ (after Bd3) is crushing. White wins material.'),
        ch('idea', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7', 'Why ...Nd7?', ['To recapture on f6 with a knight', 'To attack e4', 'To prepare ...b5', 'To trap the queen'], 0, 'No doubled pawns after Nxf6+.'),
      ],
    },
    {
      tier: 'pro',
      lessons: [
        {
          id: 'ck-p1',
          title: 'Classical main line deep',
          intro: 'Continue the Classical: after White castles long, Black castles short and strikes with ...c5.',
          line: `1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6 11. Bd2 Ngf6 12. O-O-O Be7
          13. Kb1 O-O 14. Ne4 Nxe4 15. Qxe4 Nf6 16. Qe2 Qd5 {Centralise the queen first and offer a trade on e4. (16...c5?! 17.dxc5 gives White a strong attack on the kingside.)} 17. Ne5 Qe4 {Force the queens off: Black's solid structure makes the endgame comfortable.}`,
          summary: 'Classical deep: ...O-O, trades on e4, ...Nf6, then ...Qd5 to trade queens before ...c5.',
        },
        {
          id: 'ck-p2',
          title: 'Panov: 5...Nc6 6.Bg5',
          intro: 'A sharp Panov line with a nice knight manoeuvre.',
          line: `1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 Nc6 6. Bg5 dxc4 7. d5 Ne5 8. Qd4 Nd3+ 9. Bxd3 cxd3 10. Qxd3 g6 {Black is solid.}`,
          summary: 'After 6...dxc4 7.d5 Ne5 8.Qd4 Nd3+! Black trades the dangerous bishop.',
        },
        {
          id: 'ck-p3',
          title: 'Advance: 3...c5 4.dxc5',
          intro: 'If White takes on c5, regain it with active pieces.',
          line: `1. e4 c6 2. d4 d5 3. e5 c5 4. dxc5 Nc6 5. Nf3 Bg4 6. Bb5 Qa5+ 7. Nc3 e6 8. Be3 Nge7 {Black will win back c5.}`,
          summary: 'After 4.dxc5, ...Nc6, ...Bg4 and ...Qa5+ recover the pawn.',
        },
      ],
      quiz: [
        mv('1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6 11. Bd2 Ngf6 12. O-O-O Be7 13. Kb1 O-O 14. Ne4 Nxe4 15. Qxe4', 'Redeploy the knight.', 'Nf6', '15...Nf6.'),
        mv('1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 Nc6 6. Bg5 dxc4 7. d5 Ne5 8. Qd4', 'Play the forcing move.', 'Nd3+', '8...Nd3+!'),
        ch('plan', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6 11. Bd2 Ngf6 12. O-O-O Be7 13. Kb1 O-O', 'Black’s key freeing break?', ['...c5', '...e5', '...f5', '...b5'], 0, '...c5.'),
        ch('evaluate', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7', 'Evaluate.', ['Roughly equal; White has space', 'White winning', 'Black winning', 'Forced draw'], 0, 'Solid for Black.'),
        ch('idea', '1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4', 'Why ...h6 here?', ['Give the bishop h7 if h5 comes', 'Prepare ...g5', 'Stop Ng5', 'Prepare ...Rh7'], 0, 'h5 would trap the bishop otherwise.'),
      ],
    },
  ],
};

export default caroKann;
