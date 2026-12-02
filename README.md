# Perezy’s Gambit — Chess Opening Trainer

Interactive, game-like trainer for the best chess openings for White and Black.

## 📲 Download (Android)
**[Download the app (APK)](https://github.com/YoavPerez/perezy-s-gambit/releases/latest/download/perezys-gambit.apk)**:
open this link on your phone, open the downloaded file and allow "Install unknown apps" for your browser once.
Installing over an older version keeps your progress. After that the app updates itself (see [Updates](#updates-no-new-apk-per-patch)).

## Run
```bash
npm install
npm run dev      # open the printed URL (http://localhost:5173)
npm test         # validates every lesson line & quiz position + logic tests
npm run build    # type-check + production build into dist/
```

## Android app
The same app is packaged for Android with [Capacitor](https://capacitorjs.com) (folder `android/`). It runs fully
offline (lessons, quizzes, Stockfish); only the chess.com import needs internet. The PC web app is unaffected.

```bash
npm run android:apk   # web build -> sync into android/ -> android/app/build/outputs/apk/debug/app-debug.apk
```
Requires JDK 17 and the Android SDK (installed in WSL at `~/android-sdk`; `android/local.properties` points to it).
Install: copy the APK to the phone (USB, Google Drive, email…), open it and allow "Install unknown apps" once.
Re-running the build and installing the new APK updates the app and keeps its data. Progress and imported games are
stored per device, so the phone and the PC each keep their own.

App icon/splash sources are in `assets/`; regenerate with `npx @capacitor/assets generate --android`.

### Updates (no new APK per patch)
The app updates its web code over the air from GitHub Releases ([Capgo updater](https://github.com/Cap-go/capacitor-updater),
`src/logic/otaUpdate.ts`). On launch/resume it reads `latest.json` from the repo in `package.json` → `ota.repo`,
downloads a newer bundle in the background and switches to it the next time the app is opened. A bundle that
crashes on start is rolled back. Profile → Settings shows the version and has a "Check for updates" button.

One-time setup: a public GitHub repo (created with a README so it has a commit), its `owner/name` in
`package.json` → `ota.repo`, and a fine-grained token with **Contents: Read and write** on that repo in
`export GITHUB_TOKEN=...` (e.g. in `~/.zshrc`).

```bash
npm version patch --no-git-tag-version && npm run ota:publish   # lessons/UI/logic change: everyone gets it, no APK
npm run apk:publish                                              # native change (see below): new APK + bundle
```
A new APK is only needed for native changes: adding/upgrading a Capacitor plugin, permissions, icon/splash, app name,
or `capacitor.config.ts`. For those, bump `versionCode` in `android/app/build.gradle` and the version in `package.json`,
then `npm run apk:publish`. Older installs then show a "Download" banner on Home instead of installing the new web
bundle, since that bundle may rely on the new native code.

**Back up `~/.android/debug.keystore`.** Every APK is signed with it; an APK signed with a different key won't install
over the old app (users would have to uninstall and lose their progress).

## What's inside
- **32 openings, 15+ lesson lines each** — White: Italian, Ruy Lopez, Scotch, Vienna, King's Gambit, Queen's Gambit,
  London, Catalan, English, King's Indian Attack, Smith-Morra Gambit, and 1.d4 answers to the Englund, the Indian
  Defences (KID, Grünfeld, Nimzo, QID, Bogo, Old Indian, Benoni, Benko, Budapest), the Old Benoni, the Modern and the Dutch.
  Black: Sicilian (incl. anti-Sicilians), French, Caro-Kann, Scandinavian, Pirc, Modern (1...g6), 1...e5, QGD, Slav,
  Nimzo-Indian, King's Indian, Grünfeld, Dutch, 1...Nf6 vs London/Colle/Trompowsky/Torre/Jobava, 1...e5 vs the English,
  and answers to flank openings (1.g3, 1.b3, 1.b4, 1.Nf3, 1.e3, 1.d3, 1.Nc3, 1.f4, 1.a3).
- **4 levels each** (Beginner → Intermediate → Advanced → Pro), each with lessons and a **checkpoint quiz**
  (70% to pass, which unlocks the next level). Pass all four to unlock a 15-question **Final Exam**.
- **Lesson modes:** Learn (coach explains every move) → Practice (you play, with hints) → Recall (no hints; ≤1 mistake = 3 stars).
  Every move of yours in every line has a "why" note (inline `{comments}`, shared notes in `src/data/motivations.ts`, or
  per-opening notes in `src/data/why/`); a test fails if one is missing.
- **Explore your mistakes:** in Practice, Recall and Daily Review a wrong move gets a 🔍 button that puts it on the board
  with the Stockfish eval, best reply and threats, so you can see why it fails before going back to the line. Quiz
  questions leave the board free after you answer, for the same purpose.
- **Play on:** ⚔ Play on continues against Stockfish from the position on the board, with each move explained — at the
  end of a line, while exploring a wrong move (Practice, Recall, Daily Review), in a lesson's Explore tab, after a quiz
  answer, and in game review. The Play screen links back to where you came from; Daily Review and quizzes resume at
  the same line or question.
- **Game review explore:** move pieces on a reviewed game's board to try your own ideas (or ▶ Try the best move at a
  mistake), with Stockfish's eval and best line.
- **Daily Review:** spaced repetition (SM-2) of lines you've practised. When a lesson's moves change in an update, its
  card comes due again and the lesson shows 🔄 Line updated (`src/logic/lineVersions.ts`). Lines you left in recent
  chess.com games are added when you sync, and the game review has a 🧠 Drill in review button. A session is capped
  at 20 lines (most overdue first, then "Keep going"), and a line with mistakes comes back a few lines later until you
  get it right.
- **Trouble spots:** the app remembers the few moves of yours you miss most in each line (small counts, at most 3 per
  line), warns you at them in Recall/Review and lists the worst on the Profile.
- **My repertoire:** ☆ on an opening card pins it to the top of Home and to extra practice; Profile shows how much of it
  you've learned.
- **Daily reminder (Android):** Profile → Settings, a notification at your chosen time with the number of lines due.
- **Play vs Stockfish** from the end of any lesson, with adjustable strength and an eval bar.
- **chess.com games:** connect your username (public data only, no login) to import your last 50–200 games, see your
  win rate per opening (split by colour and time control), and review each game — where you or your opponent left your
  Perezy’s Gambit lessons (matched by position, so transpositions count), with links back to the lesson, plus an optional full Stockfish pass that flags inaccuracies, mistakes and blunders.
- XP, levels/ranks, daily streak, stars, board themes, sounds. Progress is saved in the browser (localStorage);
  Profile → Backup saves it to a file (the share sheet on Android) and restores it.

## Adding content
Openings live in `src/data/openings/*.ts`. Lines use PGN-style text with `{comments}`;
inside a comment `[[e2e4]]` draws an arrow and `((d5))` highlights a square. Run `npm test` after editing —
it fails on any illegal move, on a move of yours with no explanation, on a why-note for a move the opening no longer
plays, and on one-phrase notes in the main repertoire openings. All lines were checked with Stockfish (2026-11);
re-check new lines the same way.
