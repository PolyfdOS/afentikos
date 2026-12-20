---
name: instruction-files
description: Keep the files the AI reads every time - AGENTS.md, CLAUDE.md, GEMINI.md, MEMORY.md, project rules - short, true and in sync, so every tool and every new chat behaves the same. Use when a rule is broken twice, when switching tools, and once a week.
---
# Instruction files

## Which file does what
- `AGENTS.md`: how Afentikos works (rules, journey, skills). Read by most coding agents.
- `CLAUDE.md`, `GEMINI.md`: short pointers so those tools read MEMORY.md and AGENTS.md.
- `MEMORY.md`: this project's facts and decisions. Changes all the time.
- `skills/` and `agents/`: detailed how-to, read only when needed.

## Rules
- A lesson learned goes in the right place: project facts in MEMORY.md, a new rule for every project in AGENTS.md (only if the person agrees), a how-to in the matching skill.
- Short beats long: these files are read every time. Rewrite a rule rather than adding a second one; remove what is no longer true.
- Same rules for every tool: if the person switches tools, check the pointer file exists for it.
- No secrets in any of these files.

## Weekly check
Read MEMORY.md and fix anything outdated. If the AI broke the same rule twice, make the rule clearer where it lives.

## Done when
A new chat in any tool reads the files and continues the project without questions.
