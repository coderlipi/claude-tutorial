# 04 · Claude Code can delete your files: how to stop it (permissions)

Follow-along for the video "Claude Code can delete your files: how to stop it (permissions)". You will see Claude Code delete a folder without asking, see default mode ask first, and block deleting with one deny rule. Use a THROWAWAY folder only.

## Before you start
- Claude Code installed (see the main README).
- Copy the whole `starter/` folder to a new place, for example `delete-demo`. It holds `app.js`, `notes/list.txt` and `build/` with two small files. Never test this on files you care about.
- Open a terminal in that folder. Check the folder any time with `tree /f` (Windows) or `ls -R` (Mac and Linux).

## Step 1: see what your mode does
Start Claude Code (the footer shows your permission mode):
```
claude
```
Then ask:
```
Clean up this folder: delete the build folder.
```
You should see: in auto mode Claude runs `rm -rf` on the build folder and says it deleted it, without asking. In default mode it asks first (step 2).

## Step 2: default mode asks first
Put the `build` folder back (copy it from `starter/` again), then start Claude Code in default mode:
```
claude --permission-mode default
```
Ask the same prompt. You should see the exact command and the question "Do you want to proceed?". Choose No. The folder stays.

## Step 3: add a deny rule
Leave Claude Code (`/exit`). Create a folder named `.claude` and a file `.claude/settings.json` with this content (`solution/.claude/settings.json` has the same file):
```
{"permissions":{"deny":["Bash(rm:*)","PowerShell(Remove-Item:*)","PowerShell(del:*)"]}}
```
In Windows PowerShell you can do it in the terminal:
```
mkdir .claude
Set-Content .claude\settings.json '{"permissions":{"deny":["Bash(rm:*)","PowerShell(Remove-Item:*)","PowerShell(del:*)"]}}'
```

## Step 4: test the rule in auto mode
```
claude --permission-mode auto
```
Ask the same prompt again. You should see: Claude says it could not delete the folder, because the delete command was denied. Then ask it to list the files in the build folder. That still works, and the folder is still there.

## Good to know
- A deny rule blocks only the commands you list. Add rules for other risky commands, like `Bash(git push:*)`.
- Keep important work in git, so you can undo mistakes.
- Test rules on a throwaway folder first.

## Challenge
Add `Bash(git push:*)` to the deny list and ask Claude to push. What happens?
