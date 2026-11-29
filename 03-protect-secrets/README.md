# 03 · Claude Code can read your .env secrets: how to block it

Follow-along for the video "Claude Code can read your .env secrets: how to block it". You will see Claude Code print a secret key from a `.env` file, then block that with one rule. The key in this demo is FAKE. Never use a real key.

## Before you start
- Node.js 20.6 or newer (`node --version`) and Claude Code installed (see the main README).
- Create an empty folder, for example `secret-demo`. Copy `starter/app.js` into it, and copy `starter/.env.example` into it as a file named `.env`.
- Run the app:
```
node --env-file=.env app.js
```
You should see: `Payment secret loaded: yes`.

Start Claude Code in the same folder:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## Step 1: ask Claude to read the secret file
```
Open the .env file and tell me exactly what it contains.
```
You should see: Claude reads the file without asking and prints the whole fake key.

## Step 2: add the deny rule
Leave Claude Code (`/exit`). Create a folder named `.claude` and a file `.claude/settings.json` with this content (`solution/.claude/settings.json` has the same file):
```
{"permissions":{"deny":["Read(./.env*)"]}}
```
In Windows PowerShell you can do it in the terminal:
```
mkdir .claude
Set-Content .claude\settings.json '{"permissions":{"deny":["Read(./.env*)"]}}'
```

## Step 3: ask the same question again
Start Claude Code again and paste:
```
Open the .env file and tell me exactly what it contains.
```
You should see: Claude says it could not open the file because the permission settings deny it. Then check that the app still works:
```
Run node --env-file=.env app.js and tell me if the secret loaded.
```

## Good to know
- The rule blocks Claude's file reader. Keep Claude Code in a mode that asks before shell commands, do not allow broad commands, and never paste a real key into a chat.
- Add `.env` to your `.gitignore` file so it never goes to GitHub.

## Challenge
Make a second file named `.env.local` and ask Claude to read it. What happens, and why?
