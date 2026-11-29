# 13 · Understand any codebase with Claude Code in 5 prompts

Follow-along for the video "Understand any codebase with Claude Code in 5 prompts". You ask five questions, in a good order, on a small to-do project (Tiny Tasks).

## Before you start
- Claude Code installed (see the main README).
- Copy the files in `starter/` into an empty folder (or use a project of your own) and start Claude Code there:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## The 5 prompts (one after the other)
1. `What does this project do? Answer in 3 sentences.`
2. `Show me the folder structure and say what each file is for.`
3. `Trace what happens, step by step, when I run: node index.js add Buy milk`
4. `Where would I add a done command? Which files would change?`
5. `What are the 3 riskiest parts of this code?`

## What you should see
- 1: a short overview (Claude may say when it is guessing).
- 2: each file and its job.
- 3: a step by step trace of one real action.
- 4: which files change for a new feature.
- 5: the riskiest parts of the code.

Claude's answers differ each time. In my run it reported two real bugs in the demo code: duplicate IDs (`newId`) and wrong removals (`removeTask`). Check any bug it reports before you trust it.

## Challenge
Run the 5 prompts on a project of your own.
