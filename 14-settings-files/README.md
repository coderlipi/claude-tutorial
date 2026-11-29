# 14 · Claude Code settings.json: which file wins?

Follow-along for the video "Claude Code settings.json: which file wins?". You test one setting (the model) in `settings.json` and `settings.local.json`.

## Before you start
- Claude Code installed and Windows PowerShell (see the main README). Use an empty demo folder.

## Step 1: no settings file
```
claude --permission-mode default
```
Read the model on the banner (the default).

## Step 2: settings.json
Leave Claude Code (`/exit`). Create `.claude/settings.json` (see `step2/.claude/settings.json`):
```
{"model":"haiku"}
```
In PowerShell:
```
mkdir .claude
Set-Content .claude\settings.json '{"model":"haiku"}'
```
Start Claude Code again: the banner shows Haiku.

## Step 3: settings.local.json
Leave Claude Code. Create `.claude/settings.local.json` (see `step3/.claude/settings.local.json`):
```
{"model":"opus"}
```
Start Claude Code again: the banner shows Opus. The local file wins.

## Good to know
- Share `settings.json` with your team. Keep personal choices in `settings.local.json` and do not commit it.
- I tested one setting on one version. Model names depend on your version and plan.

## Challenge
Put the same setting in both files with different values and see what happens.
