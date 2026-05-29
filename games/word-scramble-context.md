# Word Scramble — Context

## Current State
Full game with Normal + Hard modes, Firebase leaderboard, mode selection screen.

## Word Pool
- **Normal mode:** 4-6 letter words, ~175 words, 8 categories
- **Hard mode:** 7+ letter words, ~90 words, same categories
- Categories: Animal, Food, Place, Sport, Music, Nature, Pop Culture, Science/Tech

## Timers
- Normal: 20s per word
- Hard: 25s per word
- Timer bar turns red at <30%

## Scoring
- Correct without hint: 10pts
- Correct with hint: 5pts
- Wrong / timeout: 0pts
- Max score: 100/100

## Leaderboard
- Requires perfect 100/100 AND no hints used
- Stores time to complete (lower = better)
- Separate leaderboard for Normal and Hard
- Firebase: `word-scramble` and `word-scramble-hard` game IDs

## Auto-hints shown
- Letter count shown automatically (e.g. "5 letters")
- Category shown (e.g. "Animal", "Sport")
- 💡 Hint button reveals word hint — costs 5pts per word

## Pending improvements
- [ ] Could add "reveal first letter" option
- [ ] Could add skip button (-5pts or no points)
- [ ] Some Normal words might still be obscure for non-enthusiasts (QUARTZ, ENZYME, SLALOM)
