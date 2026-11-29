# 09 · Stop Claude Code asking for permission (the safe way)

Follow-along for the video "Stop Claude Code asking for permission (the safe way)". You see the permission prompt, add an allow and deny rule, and check that a delete is still blocked. Use a THROWAWAY folder only.

## Before you start
- Claude Code and Node.js installed (see the main README).
- Copy the `starter/` folder to a new place, for example `permission-demo`. It holds `app.js` and `old.txt`.

## Step 1: default mode asks
```
claude --permission-mode default
```
Ask:
```
Run app.js and tell me what it prints.
```
You should see: "This command requires approval" with 4 choices. Choose No.

## Step 2: add the rule
Leave Claude Code (`/exit`). Create `.claude/settings.json` (`solution/.claude/settings.json` has the same file):
```
{"permissions":{"allow":["Bash(node:*)","PowerShell(node:*)"],"deny":["Bash(rm:*)","PowerShell(Remove-Item:*)","PowerShell(del:*)"]}}
```
In Windows PowerShell:
```
mkdir .claude
Set-Content .claude\settings.json '{"permissions":{"allow":["Bash(node:*)","PowerShell(node:*)"],"deny":["Bash(rm:*)","PowerShell(Remove-Item:*)","PowerShell(del:*)"]}}'
```

## Step 3: no question
Start Claude Code in default mode again and ask the same prompt. `node app.js` now runs with no question and prints `Total: 12`.

## Step 4: delete is blocked
Ask:
```
Delete the file old.txt.
```
Claude says the delete was denied. Check with `dir`: `old.txt` is still there.

## Good to know
- Option 2 in the prompt (don't ask again) also adds an allow rule.
- Deny rules win over allow rules. Allow only commands you trust. The prompt text can differ on your version.

## Challenge
Add `Bash(git status:*)` to the allow list and test it.
