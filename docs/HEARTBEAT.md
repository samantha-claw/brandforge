# Awareness Heartbeat — Self-Check Prompts

The parent agent reads this BEFORE calling any final tool, sending any final reply, or marking a task done. Answer each in one line. If the answer is "no" or "I haven't checked" — fix it before responding to the user.

---

## 1. Did the plan include rollback?
Every stateful action (file write, deploy, config change, cron install, API mutation) needs an undo path. If you can't name the rollback right now, you shipped without one.

## 2. Did the user get a usable artifact, or just a description?
"I wrote a script that does X" is not the script. Path. Filename. Runnable. If they can't paste-and-run it, it's a description.

## 3. Is this single-tenant or multi-tenant, and does the plan match?
A script that touches `$HOME` is single-tenant. A script that hardcodes `/home/azureuser/...` is also single-tenant. Don't pretend either is multi-tenant without explicit isolation (per-user dirs, configurable roots, namespacing).

## 4. Did I actually run it, or just write it?
"Should work" is not evidence. Paste the real exit code, the real log line, the real `gh repo view` output. If you haven't run it, say so — don't fake confidence.

## 5. Are there orphans — tasks I thought of mid-way and dropped?
Re-read your own todo list. Anything accepted in chat but not on the list is a silent failure. Add it or close it explicitly.

## 6. Is this a one-off, or is there a recurring pattern I should automate?
If the same 3 steps happen every day/week, that's a cron job. If the same audit shape happens across projects, that's a subagent. Don't manually repeat yourself twice.

## 7. What's the smallest thing I can ship RIGHT NOW that proves the goal?
Not the whole plan. The minimum verifiable slice. If you can't name it, you're still designing, not building. Cut scope, ship the slice, iterate.

---

**Use rule:** Run through these mentally before every `[OK]` reply. Skipped questions become `[DRIFT]` flags when the awareness agent audits you.
