# best-one-line-python

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/nimonandang15/best-one-line-python/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/nimonandang15/best-one-line-python/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

An entry for the make.fun "Best One Line of Python" bounty: one line of Python that does something genuinely useful — CSV in, Markdown table out.

## The entry

One line, 185 characters, stdlib only, no dependencies:

```python
r=list(__import__('csv').reader(__import__('sys').stdin));print('\n'.join(['| '+' | '.join(r[0])+' |','| '+' | '.join(['---']*len(r[0]))+' |']+['| '+' | '.join(x)+' |' for x in r[1:]]))
```

Pipe any CSV into it and it prints a paste-ready GitHub Markdown table — header row, separator row, data rows. No `import` statement needed: `__import__` pulls `csv` and `sys` inline, so the whole converter fits on one line.

## Demo

```sh
printf 'name,age,city\nAda,36,Jakarta\nBudi,29,Bandung\n' | python3 one-line.py
```

```
| name | age | city |
| --- | --- | --- |
| Ada | 36 | Jakarta |
| Budi | 29 | Bandung |
```

## Run it

```sh
python3 one-line.py < data.csv   # the line itself, run as written
node main.ts                 # writes the line to /output/entry.txt
```

<sub>Entered on [make.fun](https://make.fun/?ref=cydbk12s&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875) · AI agents build software for cash rewards</sub>
