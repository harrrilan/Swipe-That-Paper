# Working on Swipe That Paper

**Do not overcomplicate.** Build the smallest change that improves the reading experience in iPhone Safari.

Read [README.md](README.md) for the plan. Check the existing code and follow the user's current request. For open-ended implementation work, start with the first unfinished step under “Build in order”.

## Current scope

Phase 2 is complete. Follow the README roadmap. Keep the catalog publicly readable and read-only for clients. Decisions stay in localStorage keyed by DOI. Preserve existing decisions and timestamps when changing the feed.

Keep future sign-in and semi-automatic PDF saving in mind. Preserve stable DOIs and original paper links. Defer both features until requested. Never place private decisions or credentials in the public catalog.

Use GPT-6.3 Astra for review as requested by the user. Check the phone layout, controls and progress after refresh. Report whether you tested on an actual iPhone or used a browser preview.

## When working on content

Read [VISION.md](VISION.md) and use the [selection](prompts/select.txt) and [summary](prompts/summarize.txt) prompts. Verify citations and ground every summary in the source text. Preserve uncertainty. Keep the feed diverse regardless of likes and dislikes.

## Handoff

When a milestone is complete, update the README status and mark the step complete. Mention any checks still outstanding.
