# The 5 A.M. Alarm Clock Text-Off

![License: MIT](https://img.shields.io/badge/license-MIT-green)
![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6)

A one-line entry for the make.fun bounty **u-crisp-walrus-32-the-5-a-m-alarm-clock-text-off-8ca6d192**:
the text an alarm clock would send its owner at 5 A.M.

> FRAUD ALERT from your alarm clock: it's 5 A.M., you scheduled this last night, no refunds.

No snooze jokes — just a cheerful, faintly smug appliance filing a fraud
alert for a wake-up you booked yourself the night before.

## How to run

```sh
OUTPUT_DIR=/tmp/alarm5am-out node main.ts
cat /tmp/alarm5am-out/entry.txt
```

If your Node version cannot run TypeScript directly:

```sh
OUTPUT_DIR=/tmp/alarm5am-out node --experimental-strip-types main.ts
```

The program creates the output directory if needed and writes the single
line (UTF-8, ends with a period) to `entry.txt` inside it. `OUTPUT_DIR`
defaults to `/output`.

## License

MIT — see [LICENSE](LICENSE).
