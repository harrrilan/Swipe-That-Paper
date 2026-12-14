# Swipe That Paper

**Phase 2 complete.** Open [index.html](index.html) for a quick preview. For a stable local browser address, run `python3 -m http.server 8000 --bind 127.0.0.1` in this folder and visit [localhost:8000](http://localhost:8000). No build or login is needed.

Discover loads 12 papers from Supabase. Like and Dislike save your decision in this browser before advancing. Liked papers slide right and disliked papers slide left. Reduced Motion skips the animation. Returning to the same address resumes at the first unread paper. At the end, resetting history requires confirmation.

History stays with the browser and site address. Opening the file directly, using localhost and visiting a future hosted site can each give you separate histories. Clearing site data can erase them. Test on iPhone Safari before relying on it for long-term reading.

A personal website for discovering scientific questions across disciplines. The first test is whether a few minutes on the phone leave you curious enough to open a paper you would never have searched for.

The [original project brief](VISION.md) explains why the feed spans disciplines. A good card helps the reader understand a scientific question, what made it difficult, and what the evidence leaves open. Let the reader make their own connections to statistics.

**Keep it simple.** Start with two screens, one table and a manually prepared batch. Add a feature only when it solves a problem encountered while reading or preparing papers.

## Planned reading experience

**Discover** shows one paper at a time. Lead with a question, then tell the story in about 150–200 words. Let the reader scroll vertically. Keep Dislike and Like within thumb reach. Swiping left dislikes and right likes. Show the field, year, source basis, preprint status when applicable, and a link to the original publication. Opening the paper leaves the card in place.

**Liked** lists liked papers, most recently liked first. Tap one to revisit the summary and original paper.

Resume with the first unread card after reopening Safari. When the batch runs out, offer a link to Liked. Likes and dislikes never influence which subjects appear next.

## Preparing another batch

1. Run the [selection prompt](prompts/select.txt) with search available. Set N to 12 and append the titles and DOIs already in the database. Aim for at least six fields, a mix of older and recent work, and at least one null or inconclusive result.
2. Check each citation, publication status and any retraction notice against the publisher or a reliable index. Replace duplicates, unverifiable papers and retractions.
3. Supply the actual abstract or accessible full text to the [summary prompt](prompts/summarize.txt). Check the summary against that text, especially causal claims and uncertainty. Replace papers flagged as insufficient. Label abstract-only summaries.
4. Interleave fields and import the reviewed cards in that order through the Supabase dashboard. Keep the headline separate and use the five conversational headings in the summary prompt.

Prepare batches manually at first. Reading a card requires no AI call.

### How the prompts fit together

The selection prompt returns a list of citations. For each verified paper, copy its title, authors, year and domain into the summary prompt. Paste the actual source text into `{source_text}`. The selection rationale is for curation only.

| Prompt output | What goes into Supabase |
| --- | --- |
| Verified citation | Keep the original title and publication URL separate from the generated headline. Use a lowercase DOI as the stable identifier. The current catalog requires one. |
| `insufficient_information` | If true, try a fuller source or leave the paper out of the feed. |
| `headline` and narrative fields | Keep `summary` as an ordered array of `{ heading, text }` sections. |
| `source_basis` | Record `abstract` or `full_text` and link to the source in `url`. |

Before importing, read the card alongside the source. Check that a reader can tell what the researchers observed, what they inferred and what remains uncertain. A null result can make an excellent card if the evidence and its limits are clear.

## Where data lives

- [Supabase](https://supabase.com/dashboard/project/xrixmbhkcwgcubvwygdg) holds the public catalog. [schema.sql](supabase/schema.sql) records the existing table and read-only policy. Only put public paper content there. The app uses the REST API with a publishable key in [config.js](config.js). Keep all secret keys out of the app.
- [papers.js](papers.js) is a snapshot of the first 12 cards used if the catalog request fails. The page indicates when it uses this copy. The website itself must still load.
- Browser localStorage stores `swipe-that-paper:history:v1`, keyed by DOI. Each value has `status` (liked or disliked) and `decided_at` (UTC timestamp). Missing entries are unread. Decisions never leave the browser.

## Build in order

1. **Complete** — Discover with illustrations, five conversational headings and Like/Dislike buttons.
2. **Complete** — Public read-only Supabase catalog and local history. Verified all 12 cards, refresh, two tabs, reset, failed writes and catalog fallback in Chrome at 320, 390 and 1280 pixels. Physical iPhone Safari testing is outstanding.
3. **Next** — Liked screen, most recent first. Reopen the summary or follow its citation without changing progress.
4. Add horizontal swipes and HTTPS hosting. Check scrolling, links and reopening in iPhone Safari.
5. Automate curation only if manual batches become a chore.

## Later

Keep DOI and publication links stable. When sign-in becomes useful, offer to import local choices into private per-user records. For semi-automatic PDF saving, offer an accessible PDF when available so the reader can save it to iCloud Drive from Safari. Keep the publication link when a PDF is unavailable. Both features are deferred.
