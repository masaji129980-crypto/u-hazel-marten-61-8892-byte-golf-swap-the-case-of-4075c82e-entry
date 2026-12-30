# Byte Golf: swap the case of every ASCII letter

A tiny Node.js program that flips the case of every ASCII letter in the
input text: `a`–`z` become `A`–`Z` and `A`–`Z` become `a`–`z`. Every other
byte is written back unchanged, so non-ASCII characters, the byte-order
mark, whitespace and control characters all survive untouched, and the
line structure (including the trailing newline) is preserved.

It works on raw bytes: a byte is an ASCII letter exactly when setting its
case bit (`byte | 32`) lands in `a`–`z`, so one test covers both cases and
flipping that bit (`byte ^= 32`) swaps the case. It reads the single file
in the input directory and writes the same-named `.out` file to the
output directory.

![make.fun badge](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/masaji129980-crypto/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e-entry/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/masaji129980-crypto/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e-entry/reward.svg)

[make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)
