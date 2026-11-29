# 07 · Claude Code ignores your CLAUDE.md? Check where the file is

Follow-along for the video "Claude Code ignores your CLAUDE.md? Check where the file is". You test one simple rule in three places and see which are ignored.

## Before you start
- Claude Code installed (see the main README).
- Copy each case folder (`case1-subfolder`, `case2-txt`, `case3-root`) to a new throwaway place, open a terminal there, and start Claude Code:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## The rule
Every case holds the same rule: write every code comment in ALL CAPITAL LETTERS.

## The prompt (same for all cases)
```
Add a one-line comment above cart that explains what a shopping cart is.
```
After each run, open `app.js` and look at the comment.

## What you should see
- Case 1 (`docs/CLAUDE.md`, in a subfolder): normal letters, the rule was ignored.
- Case 2 (`CLAUDE.txt`): normal letters, the rule was ignored.
- Case 3 (`CLAUDE.md` in the project folder): ALL CAPS.

## Good to know
- The name must be exactly `CLAUDE.md`, in the folder where you start Claude Code.
- A `CLAUDE.md` in a subfolder can be loaded later, when Claude works on files in that folder, but it is not read at the start.
- Claude's answers can differ, so run it yourself.

## Challenge
Add a second rule, like use tabs, and test it with a small prompt.
