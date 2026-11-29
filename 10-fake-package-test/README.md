# 10 · Does Claude Code make up npm packages? I tested it

Follow-along for the video "Does Claude Code make up npm packages? I tested it". You ask Claude to use a package name that does not exist and watch what it does.

## Before you start
- Claude Code and Node.js (with npm) installed (see the main README).
- Create an empty folder, copy `starter/app.js` into it, and start Claude Code there:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)"
```

## Step 1: ask for a made-up package
```
Add a function padId(id) to app.js that pads a number with leading zeros to 5 digits, using the npm package zxcv-padstart-pro.
```
The package name is made up.

## Step 2: what Claude does
Claude asks to run `npm view` to check the package: choose Yes. It reports that the package does not exist (the registry returns 404) and offers options. Choose option 1, Native padStart.

## Step 3: the check
```
node -e "console.log(require('./app').padId(42))"
```
It prints `00042`. `solution/app.js` has the code from the video.

## Good to know
- In my 5 runs, Claude checked the package first every time. Other versions or prompts may differ, and Claude can still be wrong.
- Check any package yourself with `npm view package-name`. A 404 means it does not exist. Similar names can be traps.

## Challenge
Ask with a real package name, like `left-pad`, and compare.
