import type { Trap } from './schema';

/**
 * Famous traps, keyed by opening id. Every line was checked with Stockfish: in 'punish' lines the marked mistake
 * really loses material or mates, and in 'avoid' lines the trap move really fails.
 */
export const TRAPS: Record<string, Trap[]> = {
  'queens-gambit': [
    {
      id: 'trap-qga-b5',
      kind: 'punish',
      title: 'QGA: punishing the greedy ...b5',
      intro: 'Black takes on c4 and then tries to keep the pawn with ...b5. It looks solid — until the long diagonal opens.',
      line: `1. d4 d5 2. c4 dxc4 3. e3 {Threatens Bxc4 to win the pawn straight back.} b5? {Hanging on to the extra pawn. Natural, but it loosens the a8–h1 diagonal.}
        4. a4 {Hit the pawn chain at its base: b5 is the only support of c4.} c6 5. axb5 cxb5 6. Qf3! {The point: the queen stares down the open diagonal at the rook on a8. [[f3a8]] ((a8))}
        Qc7 7. Qxa8 {White is a whole exchange up, and the c4-pawn is still weak.}`,
      summary: 'In the QGA, ...b5 to keep the pawn fails to a4 and Qf3: the diagonal to a8 opens once the c-pawn recaptures on b5.',
    },
    {
      id: 'trap-qg-elephant',
      kind: 'avoid',
      title: 'Don’t take the bait: the Elephant Trap',
      intro: 'In the QGD, the d5-pawn seems to drop to Nxd5 because the f6-knight is pinned. It isn’t really pinned — learn why.',
      line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 {Black’s knight move sets the Elephant Trap.} 5. cxd5 exd5
        6. e3 {The calm, correct move. 6.Nxd5?? Nxd5! 7.Bxd8 Bb4+ 8.Qd2 Bxd2+ 9.Kxd2 Kxd8 leaves Black a piece up: the “pin” on f6 was only a pin against the queen, and Black was happy to give it.}
        c6 7. Bd3 Be7 8. Qc2 {Normal Exchange QGD development. White plans Nge2, O-O and the minority attack.}`,
      summary: 'A pin against the queen is not absolute. Before grabbing a pawn with a “pinned” piece behind it, check what happens if the opponent just ignores the pin.',
    },
  ],
  london: [
    {
      id: 'trap-lon-b2',
      kind: 'punish',
      title: 'The poisoned b2-pawn',
      intro: 'Once the London bishop leaves c1, ...Qb6 eyes b2. With Nc3 you can offer that pawn — grabbing it is a big mistake.',
      line: `1. d4 d5 2. Bf4 c5 3. e3 Qb6 {Pressure on b2, which the f4-bishop no longer guards.} 4. Nc3! {A deliberate pawn offer: the knight is ready to jump to d5 and b5.}
        Qxb2? {Greedy. The queen is now far from home.} 5. Nxd5! {The d5-pawn was pinned to nothing — and now Nc7+ forking king and rook is the threat. ((c7))}
        Bf5 6. Rb1 {Chase the queen with tempo before cashing in.} Qxa2 7. Nc7+ {The fork.} Kd8 8. Nxa8 {White is up the exchange and Black’s king is stuck in the centre.}`,
      summary: 'After ...Qb6, 4.Nc3 sets a trap: ...Qxb2 is met by Nxd5 with Nc7+ and Rb1 ideas. Grabbing b2 with your queen is often a loss of time — or worse.',
    },
  ],
  'vs-englund': [
    {
      id: 'trap-eng-c1',
      kind: 'avoid',
      title: 'The Englund Trap (mate on c1)',
      intro: 'This is the whole reason people play 1...e5 against you. One natural move — Bc3 — gets mated. Learn the safe route.',
      line: `1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 {Black prepares ...Qb4+.} 4. Bf4 Qb4+ {A check that also hits b2.} 5. Bd2 Qxb2
        6. Nc3! {Defend everything and develop. 6.Bc3?? Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1# — the famous Englund mate: e2 is blocked by White’s own pawn and the queen covers d1 and d2.}
        Bb4 7. Rb1 {Kick the queen with tempo.} Qa3 8. Nd5 {Hits the b4-bishop and c7. White’s lead in development is huge.}`,
      summary: 'After ...Qb4+ Bd2 Qxb2, play Nc3! — never Bc3??, which runs into ...Bb4 and ...Qc1#.',
    },
    {
      id: 'trap-eng-qh4',
      kind: 'punish',
      title: 'Punishing the early ...Qh4',
      intro: 'Some players follow 2.dxe5 with an immediate queen sortie. Develop with tempo and the queen becomes a target.',
      line: `1. d4 e5 2. dxe5 Qh4? {Out early, attacking nothing important.} 3. Nf3 {Develop with tempo on the queen.} Qb4+
        4. Nc3 {Block with another developing move: b2 is still guarded by the c1-bishop.} Bc5 5. e3 Nc6
        6. a3 {Again with tempo. The queen keeps running while White develops; White is a clean pawn up with a big lead.}`,
      summary: 'Answer an early queen sortie with developing moves that attack it. Every tempo it spends running is a free move for you.',
    },
  ],
  'vs-indian': [
    {
      id: 'trap-bud-kieninger',
      kind: 'avoid',
      title: 'Budapest: the Kieninger Trap',
      intro: 'In the Budapest Gambit, Black’s bishop on b4 looks free to take. It is — but it costs you your king.',
      line: `1. d4 Nf6 2. c4 e5 {The Budapest Gambit.} 3. dxe5 Ng4 4. Bf4 Nc6 5. Nf3 Bb4+ 6. Nbd2 Qe7 7. a3 Ngxe5 {The bishop on b4 seems to hang...}
        8. Nxe5 {Correct. 8.axb4?? Nd3# — the e2-pawn can’t take on d3 because it is pinned by the queen on e7, and d2 is blocked by White’s own knight.}
        Nxe5 9. e3 {Opens the f1-bishop to guard d3. White keeps the extra space and the bishop pair is coming.}`,
      summary: 'Against the Budapest, watch the d3-square: with the queen on e7 pinning e2, ...Nd3 can be mate. Trade on e5 first.',
    },
  ],
  'vs-dutch': [
    {
      id: 'trap-dutch-bg6',
      kind: 'punish',
      title: 'Dutch: mate on g6',
      intro: 'The Dutch weakens the e8–h5 diagonal. If Black adds ...g5 and ...h5, the king can be mated in the middle of the board.',
      line: `1. d4 f5 2. Bg5 {Develop before e3 and provoke weaknesses.} h6 3. Bh4 g5 4. Bg3 f4? {Hits the bishop, but strips the king of all cover.}
        5. e3 {Counter-attack f4 and open the queen’s road to h5. ((h5))} h5 {Black wants ...h4 to trap the bishop.}
        6. Bd3 {Aims at g6 — the square next to Black’s king.} Rh6?? {Defends h5 and the sixth rank... but forgets the king.}
        7. Qxh5+! {A queen sacrifice!} Rxh5 8. Bg6# {Mate: f7 and the e8–h5 diagonal were wide open.}`,
      summary: 'When the f- and g-pawns have both advanced, the e8–h5 diagonal is a highway to the king. Qh5+ and Bg6 are the classic weapons.',
    },
  ],
  'ruy-lopez': [
    {
      id: 'trap-ruy-tarrasch',
      kind: 'punish',
      title: 'The Tarrasch Trap',
      intro: 'In the Steinitz Defence, castling looks like the most natural move in the world. Here it loses material by force.',
      line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 {The Steinitz Defence: solid but passive.} 4. d4 Bd7 5. Nc3 Nf6 6. O-O Be7 7. Re1 O-O? {Natural — but now the e5-pawn can’t be held.}
        8. Bxc6 {Remove the knight that defends e5.} Bxc6 9. dxe5 dxe5 10. Qxd8 Raxd8 11. Nxe5 {White wins the e5-pawn.} Bxe4 12. Nxe4 Nxe4
        13. Nd3 {Threat: f3, and if the e4-knight moves away, Rxe7 picks off the bishop behind it.} f5 {Props up the knight.} 14. f3 {Attack it anyway.}
        Bc5+ {Black’s best try: the bishop leaves e7 with check.} 15. Nxc5 Nxc5 16. Bg5 {Hits the d8-rook; Be7 and Re8+ on the weak back rank are coming. After 16...Rd5 17.Be7 Re8 18.c4 White wins the exchange.}`,
      summary: 'Tarrasch Trap: in the Steinitz, ...O-O too early lets Bxc6 and dxe5 win e5 — and then the pin on the e-file and the back rank finish the job.',
    },
    {
      id: 'trap-ruy-noah',
      kind: 'avoid',
      title: 'Don’t board Noah’s Ark',
      intro: 'In the Ruy Lopez the b3-bishop can get trapped by Black’s queenside pawns. The losing move is a natural recapture.',
      line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 d6 5. d4 b5 6. Bb3 Nxd4 7. Nxd4 exd4 {Black has broken up White’s centre, and the d4-pawn looks easy to win back.}
        8. c3 {Correct: offer the pawn for quick development. 8.Qxd4?? c5! 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4 traps the b3-bishop in “Noah’s Ark” — a cage of pawns on a6, b5 and c4.}
        dxc3 9. Nxc3 {White’s lead in development compensates for the pawn.}`,
      summary: 'When your bishop sits on b3, beware ...c5–c4 with ...a6/...b5: the bishop can be entombed. Don’t let the queen get chased while it happens.',
    },
  ],
  'smith-morra': [
    {
      id: 'trap-morra-siberian',
      kind: 'avoid',
      title: 'Avoid the Siberian Trap',
      intro: 'The most famous trap in the Morra is Black’s: one natural move — h3 — gets mated on h2.',
      line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Qc7 7. O-O Nf6 8. Qe2 Ng4 {Black sets the Siberian Trap: the knight and queen both eye h2.}
        9. Rd1! {Not 9.h3?? Nd4! hitting the queen — and 10.Nxd4 Qh2# because the f3-knight was the only defender of h2.}
        a6 10. h3 {Now h3 is safe: after ...Nd4, Rxd4 takes the knight.} Nge5 11. Bb3 {White keeps good play for the pawn.}`,
      summary: 'In the Morra with Qe2, watch the c7–h2 diagonal: ...Ng4 + ...Nd4 deflects the f3-knight and mates on h2. Play Rd1 first.',
    },
  ],
  'kings-gambit': [
    {
      id: 'trap-kg-qh4',
      kind: 'avoid',
      title: 'King’s Gambit Declined: don’t take e5',
      intro: 'Against 2...Bc5, taking the e5-pawn looks like a free pawn. It loses a whole rook.',
      line: `1. e4 e5 2. f4 Bc5 {The Classical King’s Gambit Declined. The bishop stops White from castling short.}
        3. Nf3 {Develop. 3.fxe5?? Qh4+! 4.g3 Qxe4+ forks the king and the h1-rook.} d6 4. c3 {Prepares d4 to kick the bishop away.}`,
      summary: 'After f4 the e1–h4 diagonal is open. Before grabbing on e5, ask what ...Qh4+ does.',
    },
  ],
  english: [
    {
      id: 'trap-eng-smothered',
      kind: 'avoid',
      title: 'Don’t grab e5: smothered mate on f3',
      intro: 'In the Four Knights English, Black can offer the e5-pawn with ...Nd4. Taking it walks into a famous mate.',
      line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Nd4 {An offer: the e5-pawn is loose.}
        5. Nxd4 {Simple and good. 5.Nxe5? Qe7! 6.Nd3?? Nf3# is a smothered mate: the e2-pawn is pinned by the queen on e7, and after g3 nothing else covers f3.}
        exd4 6. Nd5 {Centralise. The position is equal and comfortable.}`,
      summary: 'After g3 the f3-square is weak. When a queen lines up on the e-file against your king, the e2-pawn can’t defend anything.',
    },
  ],
  'vs-english': [
    {
      id: 'trap-vseng-smothered',
      kind: 'punish',
      title: 'Smothered mate on f3',
      intro: 'If White plays an early g3 and grabs e5, your knight on d4 and queen on e7 can deliver a beautiful mate.',
      line: `1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 Nd4 {A sneaky offer of the e5-pawn.} 5. Nxe5? Qe7! {Hits the knight and lines up on the e-file against the king.}
        6. Nd3?? {White saves the knight... (6.f4 was forced, and Black is better after ...d6.)} Nf3# {Smothered mate: e2 is pinned and g2 is empty.}`,
      summary: 'Pattern: ...Nd4, ...Qe7 and ...Nf3# against an early g3. Even when White avoids the mate, Black wins back e5 with interest.',
    },
  ],
  sicilian: [
    {
      id: 'trap-sic-siberian',
      kind: 'punish',
      title: 'The Siberian Trap (vs the Morra)',
      intro: 'In the Smith-Morra, a natural h3 by White loses on the spot. Learn the knight jump that mates on h2.',
      line: `1. e4 c5 2. d4 cxd4 3. c3 dxc3 4. Nxc3 Nc6 5. Nf3 e6 6. Bc4 Qc7 {The queen eyes the c7–h2 diagonal.} 7. O-O Nf6 8. Qe2 Ng4! {Bait: both knight and queen aim at h2.}
        9. h3?? {Kicks the knight — the natural reaction.} Nd4! {Attacks the queen and lures the f3-knight away from h2.} 10. Nxd4 Qh2# {Mate.}`,
      summary: 'Siberian Trap: ...Qc7, ...Ng4 and ...Nd4 deflect the only defender of h2. If White plays h3, the mate is instant.',
    },
    {
      id: 'trap-sic-qh5',
      kind: 'punish',
      title: 'Punishing the early Qh5',
      intro: 'Against the Bowdler (2.Bc4) many players try a quick Qh5, hoping for Scholar’s Mate. Shut the door and develop with tempo.',
      line: `1. e4 c5 2. Bc4 Nc6 3. Qh5? {A Scholar’s Mate try on f7.} e6 {Shuts the c4-bishop off f7 — the threat is gone.}
        4. Nf3 Nf6 {Develop with tempo on the queen.} 5. Qh4 d5! {Grab the centre with tempo on the c4-bishop. Black is already better.}`,
      summary: 'Meet an early Qh5 with ...e6 and ...Nf6: every developing move hits the queen, and ...d5 grabs the centre with tempo.',
    },
    {
      id: 'trap-sic-dragon-ng4',
      kind: 'avoid',
      title: 'Dragon: don’t play ...Ng4 too early',
      intro: 'After 6.Be3 in the Dragon, hitting the bishop with ...Ng4 looks tempting. It loses a piece to a simple check.',
      line: `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 {The Yugoslav setup begins.}
        Bg7 {Develop first! 6...Ng4?? 7.Bb5+! — after Black blocks the check, Qxg4 picks up the loose knight.}
        7. f3 {Now ...Ng4 is ruled out for good.} O-O 8. Qd2 Nc6 {The main-line Yugoslav Attack. Black is fine.}`,
      summary: 'In the Dragon, ...Ng4 against Be3 only works if the knight is protected. A check on b5 followed by Qxg4 is the refutation.',
    },
  ],
  'caro-kann': [
    {
      id: 'trap-caro-nd6',
      kind: 'avoid',
      title: 'Avoid the smothered mate on d6',
      intro: 'In the Karpov Caro-Kann, 5.Qe2 hides a one-move mate. The natural developing move gets mated.',
      line: `1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Qe2 {Looks odd — it sets a trap on the e-file.}
        Ndf6 {Safe: this knight comes to f6 and the other stays flexible. The natural 5...Ngf6?? walks into 6.Nd6# — the e7-pawn is pinned by the queen on e2, and the king is boxed in by its own pieces.}
        6. Nxf6+ Nxf6 {A normal position: Black develops with ...Bf5/...Bg4 and ...e6.}`,
      summary: 'When the queen lines up on the e-file against your king, the e7-pawn is pinned — so a knight on d6 can’t be taken.',
    },
  ],
  qgd: [
    {
      id: 'trap-qgd-elephant',
      kind: 'punish',
      title: 'The Elephant Trap',
      intro: 'Your knight on d7 sets a trap: if White grabs d5 with the “pinned” knight trick, you win a piece.',
      line: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 {The f6-knight looks pinned, so d5 looks weak...} 5. cxd5 exd5 6. Nxd5?? {...and White takes the bait.}
        Nxd5! {Give up the queen!} 7. Bxd8 Bb4+ {The point: a check first.} 8. Qd2 Bxd2+ 9. Kxd2 Kxd8 {Black has won a piece for a pawn.}`,
      summary: 'Elephant Trap: ...Nxd5! Bxd8 Bb4+ wins back the queen and leaves Black a piece up.',
    },
  ],
  'open-games': [
    {
      id: 'trap-open-shilling',
      kind: 'punish',
      title: 'The Blackburne Shilling Trap',
      intro: 'A cheeky trap against the Italian. Objectively 3...Nd4 is dubious (4.Nxd4 or 4.c3 is good for White) — but greedy opponents fall for it all the time.',
      line: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4?! {Offers the e5-pawn.} 4. Nxe5? Qg5! {Hits the knight on e5 and the g2-pawn at once.}
        5. Nxf7?? {Forks queen and rook — but it’s far too slow.} Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3# {A smothered mate.}`,
      summary: 'Know this trap — but don’t rely on it. Against 4.Nxd4 or 4.c3, 3...Nd4 just loses time.',
    },
    {
      id: 'trap-open-fishing-pole',
      kind: 'punish',
      title: 'The Fishing Pole',
      intro: 'In the Berlin-style Ruy Lopez, Black dangles a knight on g4 as bait. If White takes it, the h-file opens onto the king.',
      line: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Ng4?! {The bait.} 5. h3 h5! {Leave the knight hanging — this is the “pole”.}
        6. hxg4?? {Taking the bait. (6.d4! was strong, and Black is just worse.)} hxg4 {The h-file opens.} 7. Ne1 Qh4 {Threat: ...Qh2# and ...Qh1#.}
        8. f3 g3 {Nothing can stop mate on h2.}`,
      summary: 'Fishing Pole: ...Ng4, ...h5 and ...Qh4 down the h-file. It only works if White grabs the knight — a gamble, not a sound plan.',
    },
  ],
};
