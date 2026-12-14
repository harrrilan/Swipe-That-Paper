# Working on Swipe That Paper

**Do not overcomplicate.** Build the smallest change that improves the reading experience in iPhone Safari.

Read [README.md](README.md) for the plan. Check the existing code and follow the user's current request. For open-ended implementation work, start with the first unfinished step under “Build in order”.

## First milestone

Build a static Discover page with plain HTML, CSS and JavaScript. Use three verified papers from different fields and keep the cards in a local data file. Add Like and Dislike buttons that advance through the cards. In-memory decisions are enough for this prototype.

Check at phone width that the text is readable, vertical scrolling works, each source link opens the correct paper, each button advances exactly one card, and the last card leads to a clear end state. Report whether you tested on an actual iPhone or used a browser preview.

Leave Supabase, Liked, swipe gestures and automation for their respective roadmap steps.

## When working on content

Read [VISION.md](VISION.md) and use the [selection](prompts/select.txt) and [summary](prompts/summarize.txt) prompts. Verify citations and ground every summary in the source text. Preserve uncertainty. Keep the feed diverse regardless of likes and dislikes.

## Handoff

When a milestone is complete, update the README status and mark the step complete. Mention any checks still outstanding.
