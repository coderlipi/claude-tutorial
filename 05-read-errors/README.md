# 05 · Claude Code errors that scare beginners (what they mean + the fix)

Follow-along for the video "Claude Code errors that scare beginners (what they mean + the fix)". You will read four real errors, understand each one, and fix it.

## Before you start
- Claude Code and Node.js installed (see the main README).
- Create an empty folder, for example `error-demo`, and copy `starter/app.js` into it. Open a terminal there.

## How to read any error
1. Read the FIRST line: the error type.
2. Read the message: what went wrong.
3. Find the file and the line number.
4. Ignore the long list below, at first.

## Error 1: command not recognized
```
claudee --version
claude --version
```
The first command has a typo and shows red text: the term is not recognized. The second one prints the version.

## Error 2: wrong model name
```
claude --model not-a-real-model
```
Then type `say hi`. You should see a warning that the model is not recognized, and an error that says to run `/model` and pick a different model.

## Error 3: file not found
Start Claude Code:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```
Then ask:
```
Fix the bug in utils.js
```
There is no `utils.js` in the folder, so Claude says it could not find it. That is not a crash: give it the right path, or start Claude Code in the right folder.

## Error 4: the stack trace
```
node app.js
```
You should see a `ReferenceError: totl is not defined` with the file and line (`app.js:12`). Then start Claude Code and ask:
```
Run node app.js, explain the error in one sentence, then fix it.
```
Exit Claude Code and run `node app.js` again. You are done when it prints `Total: 12`.

## Challenge
Break `app.js` in a new way, and read the new error before you ask Claude.

## Compare
`solution/app.js` has the fixed code from the video.
