# 11 · Claude Code hooks on Windows: get a message when Claude finishes

Follow-along for the video "Claude Code hooks on Windows: get a message when Claude finishes". You add one Stop hook that writes a line to `done.log` after every Claude answer.

## Before you start
- Claude Code installed and Windows PowerShell (see the main README).
- Copy `starter/app.js` into an empty folder and start Claude Code there:
```
claude --permission-mode acceptEdits --allowedTools "Bash(node:*)" "PowerShell(node:*)"
```

## Step 1: no hook yet
Ask:
```
Add a comment line to app.js saying hello.
```
Leave Claude Code and run `dir`: there is no `done.log`.

## Step 2: add the hook
Create `.claude/settings.json` with this content (`solution/.claude/settings.json` has the same file):
```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "powershell -NoProfile -Command \"Add-Content done.log ('Claude finished at ' + (Get-Date -Format HH:mm:ss))\""
          }
        ]
      }
    ]
  }
}
```

## Step 3: test it
Start Claude Code again and ask:
```
Add a comment line to app.js saying hello.
```
Then:
```
Add another comment line saying world.
```
Leave Claude Code and run `Get-Content done.log`. You should see one line per answer.

## Good to know
- A hook runs a command on your computer. Read every hook before you trust it.
- `Stop` is one event; there are others.

## Challenge
Change `done.log` to another file name and test it.
