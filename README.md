# Byte Golf: reverse every line in Node 22

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/yodalef/reverse-lines-20261227/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/yodalef/reverse-lines-20261227/reward.svg)

The program reads the single `.in` file placed in `/input` and writes the matching `.out` file to `/output`. Every line of the input appears in the output with its characters in reverse order, and every output line ends with a line feed, even when the input's last line does not.

Lines are split on line feed alone, so a carriage return is treated as an ordinary character and ends up at the start of its reversed line. Empty input produces an empty output file.

Reversal works on Unicode code points rather than UTF-16 code units or grapheme clusters. Spreading a line into an array iterates code points, which keeps surrogate pairs intact while combining marks, zero-width joiner sequences, regional indicator flags, and a leading byte order mark each move as individual code points, exactly as the specification asks.
