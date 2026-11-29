# 12 · Claude Code context: see it, shrink it, reset it

Follow-along for the video "Claude Code context: see it, shrink it, reset it (/context /compact /clear)".

## Before you start
- Claude Code installed (see the main README).
- Copy `starter/app.js` (long on purpose) and `starter/README.md` into an empty folder and start Claude Code there:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## Step 1: build a long chat
Ask these, one after the other:
```
Explain what every function in app.js does, in detail.
Now group the functions by what they do, and explain each group.
Write a short guide to this project for a new developer.
```

## Step 2: /context
Type `/context` and read the Messages line.

## Step 3: /compact
Type `/compact` (about half a minute), then `/context` again. Messages should be smaller.

## Step 4: /clear
Type `/clear`, then `/context`. Messages should be near zero, and Claude has forgotten the chat.

## My numbers
Messages 24.3k, then 18.2k, then 130 tokens (window: 1 million tokens). Yours will differ by project and version.

## Challenge
Run `/context` before and after each step and write the numbers down.
