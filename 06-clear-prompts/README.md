# 06 · Vague prompts make Claude Code guess (what to type instead)

Follow-along for the video "Vague prompts make Claude Code guess (what to type instead)". For three small tasks you run a vague prompt and a clear prompt in a fresh folder, then compare the real results with `node try.js`.

## Before you start
- Claude Code and Node.js installed (see the main README).
- Each example folder (`ex1-date`, `ex2-sort`, `ex3-shorten`) holds a nearly empty `app.js` and a `try.js` that runs whatever function Claude writes. For each run, copy the folder's two files into a fresh empty folder, so the vague and the clear run start from the same files.
- Start Claude Code in that folder:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## Example 1: date format
What I want: 05/03/2026 (day / month / year)

Vague prompt:
```
Add a function to format a date.
```
Clear prompt (in another fresh folder):
```
Add formatDate(date) that returns DD/MM/YYYY, for example 05/03/2026.
```
Exit Claude Code and run `node try.js` after each one, then compare.

## Example 2: sort order
What I want: prices: 40, 12, 5 (highest first)

Vague prompt:
```
Sort the products.
```
Clear prompt (in another fresh folder):
```
Add sortByPrice(products) that returns a NEW array sorted from the highest price to the lowest. Do not change the original array.
```
Exit Claude Code and run `node try.js` after each one, then compare.

## Example 3: shorten text
What I want: The quick brown f... (20 characters)

Vague prompt:
```
Add a function to shorten long text.
```
Clear prompt (in another fresh folder):
```
Add truncate(text) that cuts text longer than 20 characters and ends it with three dots, so the result is at most 20 characters long.
```
Exit Claude Code and run `node try.js` after each one, then compare.

## Good to know
- Claude's answers differ from run to run. In my test runs: the vague date prompt gave a year-first format in 3 of 3 runs; the vague sort prompt sorted lowest first in 3 of 3 runs; the vague shorten prompt picked a limit of 100 characters in 2 runs and 20 in the run in the video; a fourth vague prompt, `Add validation to makeUser.`, accepted an age of 150 in 2 of 4 runs.
- Clear does not mean long. It means exact: say the format, the order or limit, and give one example of the result you want.

## Challenge
Take a vague prompt you use often, add the exact result you want, and compare.
