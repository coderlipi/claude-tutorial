# 02 · Claude Code: tests pass but the code is wrong

Follow-along for the video "Claude Code: tests pass but the code is wrong (how to catch it)". Claude writes the code and the tests, everything passes, and the code is still wrong. You catch it with one test of your own.

## Before you start
- Node.js and Claude Code installed (see the main README).
- Create an empty folder, for example `shop-demo`, and copy `starter/app.js` and `starter/test.js` into it.
- Open a terminal in that folder and run `node test.js`. You should see one line starting with PASS.

## The rule
Our shop rule, in my head: an order of 50 dollars or more ships free. But I will write it the way most of us do: "over 50 dollars". The two are different at exactly 50.

Start Claude Code in the same folder:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## Step 1: ask the way most of us write the rule
```
Add a function freeShipping(total): orders over 50 dollars ship free. Add a test for it.
```
You should see: a `freeShipping` function in `app.js`, three new tests in `test.js`, and all checks passing. Read Claude's answer: it says exactly 50 does not qualify, because "over 50" is strict.

## Step 2: write ONE test yourself, from the real rule
Exit Claude Code (type `/exit`), then add this line at the bottom of `test.js` and save:
```
check("a 50 dollar order ships free", freeShipping(50), true);
```
Run `node test.js`. You should see four lines starting with PASS and one FAIL: a 50 dollar order should ship free, and the code says no. The green tests only proved that Claude agreed with itself.

## Step 3: fix the code and protect your test
Start Claude Code again and paste:
```
This test I wrote fails. The rule is: 50 dollars or more ships free. Fix the code and do not change my test.
```
You should see: the comparison changed so that 50 qualifies, and a note that one of Claude's own old tests (the one for exactly 50) now conflicts with your rule. Claude leaves your test alone.

## Step 4: fix the old test
```
Yes, line 10 is the old rule. Change it to expect true.
```
Your line number can differ: use the line Claude names. Then exit and run `node test.js`. You are done when all five lines start with PASS.

## Three habits
1. Write the exact rule with the edge: "50 or more", not "over 50".
2. Write one test yourself, from the real rule.
3. Tell Claude: do not change my test.

## Challenge
Try the same trick with another rule, like "under 18" and "18 or younger". Write the test yourself first, then let Claude fix the code.

## Compare
`solution/` holds the code at the end of the video. Claude answers differ each time, so your result can look different if the tests pass.
