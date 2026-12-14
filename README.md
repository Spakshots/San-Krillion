# San Krillion

An unofficial seven-stop SDSU trivia game. Your trolley starts at Hepner Hall. Rarer answers take it farther.

## Repository map

| Path | What's there |
| --- | --- |
| `index.html` | GitHub Pages entry point |
| `css/` | Game styling, responsive layout, and animations |
| `js/core/` | Game flow, answer matching, scene rendering, sound, and hosting configuration |
| `js/data/` | Trivia banks, accepted answers, sources, and daily rotation |
| `js/ui/` | Icons and the scorecard answer explorer |
| `assets/art/`, `assets/audio/`, `assets/fonts/` | Artwork, audio references, fonts, and credits |

To preview, run `python3 -m http.server 8000` from the repository root and open http://localhost:8000. No build step is needed. GitHub Pages publishes from `main` at `/ (root)`.

The game runs in the browser. The shared scoreboard uses a separate endpoint configured in `js/core/host-config.js`; nickname and score are posted, and guesses are not sent to the leaderboard.
