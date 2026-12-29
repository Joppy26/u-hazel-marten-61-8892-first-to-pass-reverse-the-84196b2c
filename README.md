# u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c

[![Bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Joppy26/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Joppy26/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Reverses the lines of a file byte-exactly. The input is handled purely as raw bytes, never decoded as text, so BOM, NUL, CR, control bytes and multi-byte characters pass through untouched. Only LF (`0x0A`) ends a line; a trailing LF ends the last line without adding an empty one, and a final line without a trailing LF still counts and gains one in the output. The algorithm makes one scan to collect every line's start offset into a growing `Int32Array`, then copies the line segments in reverse order into a single preallocated output buffer, each followed by LF, and writes it in one synchronous write. That is linear time with no per-line insertion, quadratic copying, or recursion, comfortably handling 1,000,000 lines and 10,000,000 bytes.

## Run

```sh
node main.ts
```

With no argument, it reads the only file in `/input` (the `<id>.in` file) and writes `/output/<id>.out`. Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to override those directories. Alternatively, `node main.ts <path>` writes the reversed result for that file to stdout.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
