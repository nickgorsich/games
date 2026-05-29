# Games — ChudLand Context

**URL:** https://nicholas-games.surge.sh
**Deploy:** `cd ~/projects/games && surge --project . --domain nicholas-games.surge.sh`
**Firebase:** games-e0b2b (apiKey: AIzaSyBgzcPt7bMi0EujHQ3-YOfAKM8_i-dMzCM)
**Authorized domains:** nicholas-games.surge.sh (add new ones in Firebase Console → Auth → Settings)

## Site
- Name: ChudLand
- Tagline: "Nicholas' Project Portfolio"
- Multi-tag support on game cards (pass `tags:[...]` array instead of `tag:''`)
- Filters: All, Arcade, Puzzle, Word, Strategy, Adventure, 1v1, Utility

## Games (in order)
| ID | Title | Tags | File |
|---|---|---|---|
| speed-wordle | Speed Wordle | word | games/speed-wordle.html |
| treasure-hunt | Treasure Hunt | adventure | games/treasure-hunt.html |
| brawl-stats | Brawl Stars Stats | utility | games/brawl-stats.html |
| catan | Catan Dice | strategy | games/catan.html |
| snake | Snake | arcade | games/snake.html |
| breakout | Breakout | arcade | games/breakout.html |
| ttt | Tic Tac Toe | strategy, 1v1 | games/tic-tac-toe.html |
| 2048 | 2048 | puzzle | games/2048.html |
| memory | Memory Match | puzzle | games/memory.html |
| word | Word Scramble | word | games/word-scramble.html |
| password-gen | Password Generator | utility | games/password-gen.html |

## Firebase Score Structure
```
users/{uid}/scores/{game-id} = { bestScore, bestDate, timesPlayed }
leaderboard/{gameId}/entries = { displayName, uid, time, date, createdAt }
users/{uid}/catan-history = { date, counts, rolls, totalRolls, savedAt }
```
Shared module: `firebase-scores.js` — exports GS (signIn, signOut, onAuth, getScore, saveScore, getAllScores, submitLeaderboard, getLeaderboard, saveCatanGame, getCatanHistory)
Memory uses lowerIsBetter=true (time in seconds). Treasure Hunt + Speed Wordle same.

## Game Notes
- **Snake:** Speed selector (Normal/Fast/Ludicrous) + Wall Wrap toggle. Speed scales with score.
- **Word Scramble:** Two modes — Normal (4-6 letter words, 200-word pool, 15s timer, LB key: 'word-scramble') and Hard (7+ letter words, ~90-word pool, 20s timer, LB key: 'word-scramble-hard'). 8 categories each: Animal, Food, Place, Sport, Music, Nature, Pop Culture, Science. Leaderboard requires 100/100 (all correct, no hints). Mode select shown on load.
- **2048:** New-tile appear animation + merge pop animation
- **Speed Wordle:** words.json (5808 words), Firebase leaderboard, timer starts on first keypress
- **Treasure Hunt:** 5 locations, background changes per location, Minecraft hotbar, Firebase leaderboard
- **Catan Dice:** Animated unicode dice, live bar chart, save game history to Firebase
- **Brawl Stars Stats:** Requires local Flask proxy (brawl_api.py) at localhost:5000
- **Password Gen:** No Firebase needed. Strength indicator, all client-side.

## Recent Features Added
- **Recently Played strip:** hub shows top 5 played games (localStorage `chudland_recent`) as compact icon+title cards above the grid; only visible on "All" filter
- **Sound effects:** Snake (food beep 880Hz, game over 180Hz sawtooth), Breakout (brick tick 440Hz, life lost 150Hz, level-up arpeggio). Shared mute key `chudland_muted` in localStorage. 🔇/🔊 toggle in each game's topbar
- **2048 tile animation:** Full FLIP-technique slide animation (120ms ease). Tiles are absolutely positioned; on each move, old positions are saved, new positions rendered, inverted transform applied, then cleared to animate. New tiles appear with pop animation after slide

## Pending / Backlog
- [ ] Wordle — add to it anytime (words.json already has 5808)
- [ ] Brawl Stars — polish UI further when ready
- [ ] More games: Minesweeper, Wordle (Wordle is up, but could improve)
- [ ] Track & Field app (send Apple Notes data when ready)
- [ ] Add more games Nicholas built: none remaining currently

## Working Method
- Nicholas codes with Claude Code at his desk
- Jarvis manages context, backlog, deploys, and plans remotely
- CONTEXT.md is the handoff doc — keep it accurate so Claude Code sessions can `read CONTEXT.md` and know exactly where things stand
