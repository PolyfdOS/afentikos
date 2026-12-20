---
name: sub-agents
description: Use the roles in agents/ as helper agents when the tool supports them - for a fresh pair of eyes, parallel work or a long check - and keep the main conversation short. Use for reviews, research, tests and big independent tasks.
---
# Sub-agents

## When to use one
- A fresh review: the Guard checks safety or the Tester tries to break the code without seeing your reasoning, so they do not just agree with you.
- A long task that would fill the conversation: running all tests, checking every screen, researching options. The helper returns only the answer.
- Two independent tasks at the same time (a landing page and a database table).

## When not to
Small tasks you can do in a few steps, or tasks that need the whole conversation. Each helper costs time and usage.

## How
- Give the helper a full brief: the goal, the files, what is already done, what "done" means, and what not to touch. It knows nothing else.
- Ask for a short answer: what it found, what it changed, what it did not check.
- Check its result before telling the person; a helper can be confidently wrong.
- If the tool has no sub-agents, switch role yourself and follow the same role file.

## Done when
The helper's result is checked and the useful part is in MEMORY.md or the code.
