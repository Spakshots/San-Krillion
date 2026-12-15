# San Krillion

An unofficial seven-stop SDSU trivia game. Your trolley starts at Hepner Hall. Rarer answers take it farther.

## Beta and official release

- **Beta:** https://spakshots.github.io/San-Krillion/ (this repository). Test new work here first.
- **Official:** https://sankrillion.com/ (the `Spakshots/san-krillion-web` repository). This stays on the last explicitly approved build.

Both deploy from their own `main` branches. Promote an exact tested commit deliberately; nothing here auto-publishes to the official site. Keep the official repository's `CNAME`, official page metadata and HTTPS settings. Remove the beta badge and noindex tag if copying the beta HTML. Verify the official game and a read-only leaderboard request after each promotion.

The backend files beta scores into separate round records based on the GitHub Pages origin, not a client-provided flag. Existing official rankings are not copied or reset. Each site's browser-local tickets are separate. Beta feedback is kept out of the normal inbox.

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

### Dec. 15, 2026 – Jan. 13, 2027

The 30 San Diego-date daily rounds have seven pinned prompts each. The same
question sets are also practice rounds 72–101; practice shuffles order, not
membership or points. The daily and practice boards are separately keyed.
Previous rounds keep their original question sets and scoring.

The complete answer-bank export can be regenerated with:

```sh
node tools/validate-sprint.cjs "San Krillion Winter Answer Bank.json"
```

The export records answer aliases, point values, and primary source URLs. Rarity
is editorial. “Too Clever” flags plausible common traps, not measured frequency.
These are bounded catalog, roster, directory and open-data snapshots; they do
not claim to cover unrecorded slang, private rosters, or every outside database.
