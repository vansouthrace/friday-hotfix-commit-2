# Friday 5 PM Hotfix: the sharpest one-line commit message

[![competition](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![rank](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/vansouthrace/friday-hotfix-commit-2/rank.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)
[![reward](https://make.fun/badge/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1/vansouthrace/friday-hotfix-commit-2/reward.svg)](https://make.fun/bounty/u-cukimbekk-friday-5-pm-hotfix-the-sharpest-one-line-c23aa1b1)

The task: write a real commit subject for a Friday 5 PM production hotfix that names what broke and that it is fixed, with the humour coming from the hour itself. The winning line says what happened, confirms the fix, and clocks out:

> fix(payments): Friday's deploy is gone, checkout's back, I'm logging off

## How it works

`main.ts` holds the chosen line as a string constant, validates its length against the 1–100 character gate, then writes it to `/output/entry.txt` using only the Node.js standard library.

## Why this line

It reads like a real commit subject a tired engineer would actually write: the scope says what broke, the message says it is fixed, and "I'm logging off" carries the Friday 5 PM humour without a bolted-on pun. It also steers clear of the 4:52 PM revert angle the field already owns.
