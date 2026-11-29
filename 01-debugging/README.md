# 01 · Claude Code debugging: fix 3 real bugs

Follow-along for the video "Claude Code debugging: fix 3 real bugs". You will fix three bugs with Claude Code and prove each fix with tests.

## Before you start
- Node.js and Claude Code installed (see the main README).
- Create an empty folder, for example `debug-demo`, and copy `starter/app.js` and `starter/test.js` into it.
- Open a terminal in that folder.

## Step 0: see the failing tests
```
node test.js
```
You should see 4 lines starting with FAIL and 2 lines starting with PASS. The last FAIL says "crashed: Cannot read properties of undefined (reading 'city')".

Then start Claude Code in the same folder:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```
(`acceptEdits` lets Claude change files without asking each time; `allowedTools` lets it run `node` to check its work. Use it only on files you can afford to change.)

## Step 1: the average bug
Paste this prompt:
```
The test for average fails. Find the bug, explain it in one sentence, and fix it.
```
You should see: a one-sentence explanation of the cause (the loop stops one element early), a one-line change in `app.js`, and the average tests passing.

## Step 2: cause first, then fix
First ask for the cause only:
```
The test isAdult(18) fails. Explain why, but do not change any code yet.
```
You should see: an explanation, and `app.js` unchanged. Then:
```
Now fix it.
```
You should see: the comparison changed so that 18 counts as an adult.

Why do it in two steps? When you understand the cause before the fix, you learn the mistake and you can check that the fix matches it.

## Step 3: the crash
```
getCity crashes when the user has no address. Fix it so it returns Unknown, and show me what you changed.
```
You should see: a change that handles a missing address and returns "Unknown", and a short description of what changed.

## Check
Exit Claude Code (type `/exit`) and run:
```
node test.js
```
You are done when all six lines start with PASS.

## Challenge
Break the code on purpose (for example change a comparison), run `node test.js`, and fix it again with the same prompt style. Then try a bug of your own.

## Compare
`solution/` holds the fixed code from the video, after the recording is reviewed. Your fix can look different if the tests pass.
