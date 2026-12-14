# Swipe That Paper

**Status** — The static Discover prototype is complete. Open [index.html](index.html) in a local browser. No installation, server or account is needed. The three illustrated papers live in [papers.js](papers.js).

Like and Dislike advance one paper at a time. The last screen shows how many papers you liked. Restarting or refreshing clears all choices. The Liked screen, persistent storage and swipe gestures are planned.

Tested in Chrome at 320, 390 and 1280 pixels wide. A physical iPhone Safari check is still outstanding.

A personal website for discovering scientific questions across disciplines. The first test is whether a few minutes on the phone leave you curious enough to open a paper you would never have searched for.

The [original project brief](VISION.md) explains why the feed spans disciplines. A good card helps the reader understand a scientific question, what made it difficult, and what the evidence leaves open. Let the reader make their own connections to statistics.

**Keep it simple.** Start with two screens, one table and a manually prepared batch. Add a feature only when it solves a problem encountered while reading or preparing papers.

## Planned reading experience

**Discover** shows one paper at a time. Lead with a question, then tell the story in about 150–200 words. Let the reader scroll vertically. Keep Dislike and Like within thumb reach. Swiping left dislikes and right likes. Show the field, year, source basis, preprint status when applicable, and a link to the original publication. Opening the paper leaves the card in place.

**Liked** lists liked papers, most recently liked first. Tap one to revisit the summary and original paper.

Resume with the first unread card after reopening Safari. When the batch runs out, offer a link to Liked. Likes and dislikes never influence which subjects appear next.

## Preparing the first 12-paper batch

1. Run the [selection prompt](prompts/select.txt) with search available. Set N to 12 and append the titles and DOIs already in the database. Aim for at least six fields, a mix of older and recent work, and at least one null or inconclusive result.
2. Check each citation, publication status and any retraction notice against the publisher or a reliable index. Replace duplicates, unverifiable papers and retractions.
3. Supply the actual abstract or accessible full text to the [summary prompt](prompts/summarize.txt). Check the summary against that text, especially causal claims and uncertainty. Replace papers flagged as insufficient. Label abstract-only summaries.
4. Interleave fields and import the reviewed cards in that order through the Supabase dashboard. Keep the headline separate and use the five conversational headings in the summary prompt.

Prepare batches manually at first. Reading a card requires no AI call.

### How the prompts fit together

The selection prompt returns a list of citations. For each verified paper, copy its title, authors, year and domain into the summary prompt. Paste the actual source text into `{source_text}`. The selection rationale is for curation only.

| Prompt output | What goes into Supabase |
| --- | --- |
| Verified citation | Keep the original title and publication URL separate from the generated headline. Leave missing DOIs empty. |
| `insufficient_information` | If true, try a fuller source or leave the paper out of the feed. |
| `headline` and narrative fields | Keep `summary` as an ordered array of `{ heading, text }` sections. |
| `source_basis` | Record `abstract` or `full_text` and put the URL of the material actually used in `source_url`. |

Before importing, read the card alongside the source. Check that a reader can tell what the researchers observed, what they inferred and what remains uncertain. A null result can make an excellent card if the evidence and its limits are clear.

## Smallest build

Use plain HTML, CSS and JavaScript with the Supabase JS client. Host the static site over HTTPS on Vercel and open its URL in iPhone Safari.

Use one Supabase Auth account for yourself. Disable public signups. Enable [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) and restrict reads and decision updates to your account ID. Use only a [publishable key](https://supabase.com/docs/guides/api/api-keys) in the browser. Import papers through the dashboard.

One `papers` table is enough for one reader.

| Purpose | Columns |
| --- | --- |
| Feed order | `id` (increasing integer) |
| Citation | `title`, `authors`, `year`, `journal`, `domain`, `publication_type`, `doi` (unique when present), `url` (unique) |
| Reading | `headline`, `summary`, `source_basis`, `source_url` |
| Decision | `status` (unread, liked or disliked), `decided_at` |

Fetch unread rows by ID. On Like or Dislike, update the decision and timestamp. Advance only once the write succeeds. If it fails, keep the card visible and offer retry.

## Build in order

1. **Complete** — Static Discover page with three real summaries, source links, Like and Dislike. Check the layout on an iPhone before adding gestures.
2. Connect Supabase, import the batch and add Liked. Verify that signed-out visitors cannot read or change papers.
3. Add horizontal swipes. In Safari, check that scrolling and tapping links never trigger a decision, and that reopening the site preserves progress.
4. Read through the batch. If the cards feel repetitive, adjust selection. If the science feels thin, compare the summaries with their sources. Automate batch preparation only once you're happy with what you're reading and refilling the feed becomes a chore.
