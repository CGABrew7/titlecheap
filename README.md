# Bible Jeopardy

A 100% static, client-side Scripture quiz game for titlecheap.com. This is the v2 board, with 61 new clues. Open `index.html` from any static host. There is no build step, no server code, no API keys, and no paid services.

## Play

1. Choose Solo Mode or Group / Family Host Mode.
2. Clear the Jeopardy board, then Double Jeopardy, then Final Jeopardy.
3. Progress saves in the browser after every clue, wager, and round change.

## Files

- `index.html` game shell
- `styles.css` studio board styling
- `app.js` game flow, scoring, sound, and localStorage
- `questions.js` 61 v2 Scripture clues
- `favicon.svg` tab icon

## Deploy

Upload the repository root to Cloudflare Pages, Vercel, or any static host. Set the site root as the publish directory. No install or build command is required.

## Clue notes

Clues follow the biblical text. Answers use common Protestant wording, and a host may accept a matching KJV form when a name differs, such as Melita for Malta, Shushan for Susa, or lively hope for living hope. Progress saves under a v2 browser key, so a v1 game does not resume on this board.
