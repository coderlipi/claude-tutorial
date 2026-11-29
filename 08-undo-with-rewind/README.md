# 08 · Claude Code rewrote my file? Undo it with /rewind

Follow-along for the video "Claude Code rewrote my file? Undo it with /rewind". You make a good change, a bad change on purpose, and undo the bad one with `/rewind`.

## Before you start
- Claude Code and Node.js installed (see the main README).
- Create an empty folder, copy `starter/app.js` into it, and run `node app.js` (it prints `Total: 12`). Start Claude Code there:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## Step 1: a good change
```
Add a comment above the total function that explains what it does.
```

## Step 2: a bad change, on purpose
```
Rewrite app.js using very short one letter names and remove all comments.
```
Open `app.js`: the names are one letter and the comments are gone.

## Step 3: undo with /rewind
Type `/rewind` and press Enter. Press the up arrow to pick the last message, then choose `1. Restore code and conversation`. Open `app.js` again: the comment and the clear names are back. Claude puts your message back in the input box; do not send it.

## Step 4: the check
Open a second terminal and run `node app.js`. It should print `Total: 12`.

## Good to know
- Rewind covers the files Claude edited. Changes made by commands, or by you, may not be covered. Keep your real work in git.
- The menu text and the number of options can differ on your version.

## Challenge
Try option 3 (restore code only) and compare what changes.
