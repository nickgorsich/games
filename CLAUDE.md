# ChudLand Games — CLAUDE.md

## What This Is
A personal game arcade hub deployed at https://nicholas-games.surge.sh. 11 complete games with Firebase Auth + Firestore leaderboards.

## Tech Stack
- **Frontend**: Vanilla HTML/CSS/JS (ES6 modules), no build system
- **Auth/DB**: Firebase v10.12.0 (Google OAuth, Firestore leaderboards)
- **Brawl Stars**: Node.js Express proxy (brawl-server/) + alternative Flask proxy
- **Deploy**: Surge.sh

## Games Built (All Complete)
| ID | Title | Type | Leaderboard |
|----|-------|------|-------------|
| speed-wordle | Speed Wordle | Word | Yes (time-based) |
| treasure-hunt | Treasure Hunt | Adventure | Yes |
| brawl-stats | Brawl Stars Stats | Utility | No |
| catan | Catan Dice Roller | Strategy | No |
| snake | Snake | Arcade | Yes |
| breakout | Breakout | Arcade | No leaderboard yet |
| ttt | Tic Tac Toe | Strategy/1v1 | No |
| 2048 | 2048 | Puzzle | Yes |
| memory | Memory Match | Puzzle | Yes (lowerIsBetter) |
| word | Word Scramble | Word | Yes (100/100 required) |
| password-gen | Password Generator | Utility | N/A |

## Shared Module: firebase-scores.js
Exports `GS` object with auth, per-user scores, and leaderboard ops. All games import this.

## Hub Features (index.html)
- Responsive grid with filter tabs (Arcade, Puzzle, Word, Strategy, Adventure, 1v1, Utility)
- Recently played strip (top 5, localStorage: `chudland_recent`)
- User stats modal: personal best, play count, leaderboard rank per game
- Firebase Google OAuth sign-in

## What's Missing / Next Steps
1. Minesweeper game (listed in backlog, not built)
2. Breakout leaderboard (only needs ~11 lines of leaderboard modal code)
3. Tic Tac Toe leaderboard
4. Brawl Stars UI polish (mobile responsiveness, loading states)
5. Word Scramble: some Normal mode words are obscure (QUARTZ, ENZYME, SLALOM)
6. Brawl Stars proxy needs env var setup for deploy (no automated config)
