---
name: checkpoints-and-undo
description: Make sure every working state is saved and any change can be undone in seconds - git save points before and after each step, the tool's rewind, and a tested way back online. Use before every risky change, and when the person says "it worked before" or "go back".
---
# Checkpoints and undo

## Save points
- Before a risky change (database, login, payments, big redesign): commit the working state with a clear message.
- After each working feature: commit, then push to the person's private GitHub repository, so work survives a broken laptop.
- Never leave the day with work that is not committed and pushed.

## Going back
- Small mistake in the current chat: use the tool's rewind or undo if it has one, or revert the files from the last commit.
- "It worked yesterday": find the last good commit, show the person what changed in plain words, and bring back only the broken part. Never rewrite or delete history: add a new commit that undoes it.
- Online version broken: roll back to the previous deployment on Vercel first, then fix calmly (ship-it).

## Tell the person
"Everything is saved step by step. Nothing can be lost; we can always go back." Say it whenever they are worried.

## Done when
Every finished step is a commit on GitHub, and you have shown once that going back works.
