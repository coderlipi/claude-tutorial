# Claude Code Learning: follow-along code

Code and step-by-step instructions for the CoderLipi YouTube videos about Claude Code. Every folder matches one video: copy the starter files, run the same prompts, and compare with the result.

## How to use a folder
1. Open the folder's README and follow the steps.
2. Copy the files in `starter/` into an empty folder on your computer.
3. Start Claude Code in that folder and paste the prompts from the README, one at a time.
4. Run the tests again to check your result.

Claude Code answers can differ a little each time. If your fix looks different from the one in `solution/`, that is fine as long as the tests pass.

## You need
- Node.js (any recent version): check with `node --version`
- Claude Code installed and signed in: check with `claude --version`
- A code editor such as VS Code

## Videos
| Folder | Video | Topic |
|---|---|---|
| [01-debugging](01-debugging/README.md) | Claude Code debugging: fix 3 real bugs | Find and fix bugs with prompts |
| [02-tests-pass-code-wrong](02-tests-pass-code-wrong/README.md) | Claude Code: tests pass but the code is wrong | Catch a wrong rule with your own test |
| [03-protect-secrets](03-protect-secrets/README.md) | Claude Code can read your .env secrets: how to block it | Block Claude from reading .env with a deny rule |
| [04-stop-deleting-files](04-stop-deleting-files/README.md) | Claude Code can delete your files: how to stop it | Permission modes and deny rules for delete commands |
| [05-read-errors](05-read-errors/README.md) | Claude Code errors that scare beginners | How to read 4 common errors and fix them |
| [06-clear-prompts](06-clear-prompts/README.md) | Vague prompts make Claude Code guess | Compare a vague and a clear prompt on three tasks |
| [07-claude-md-wrong-place](07-claude-md-wrong-place/README.md) | Claude Code ignores your CLAUDE.md | Where CLAUDE.md must be and why it is ignored |
| [08-undo-with-rewind](08-undo-with-rewind/README.md) | Claude Code rewrote my file? Undo it with /rewind | Undo Claude's changes with /rewind |
| [09-safe-permissions](09-safe-permissions/README.md) | Stop Claude Code asking for permission (the safe way) | Allow safe commands, deny dangerous ones |
| [10-fake-package-test](10-fake-package-test/README.md) | Does Claude Code make up npm packages? | A test with a made-up package name |
| [11-hooks-windows](11-hooks-windows/README.md) | Claude Code hooks on Windows | A Stop hook that writes a line when Claude finishes |
| [12-context-commands](12-context-commands/README.md) | Claude Code context: see it, shrink it, reset it | /context, /compact and /clear with real numbers |
| [13-understand-a-codebase](13-understand-a-codebase/README.md) | Understand any codebase with Claude Code in 5 prompts | Five read-only questions to learn a project |
| [14-settings-files](14-settings-files/README.md) | Claude Code settings.json: which file wins? | settings.json vs settings.local.json |

## Safety
The starter code is small demo code written for the videos. Always read what Claude Code changes before you accept it, and try new prompts on a copy of your files.
