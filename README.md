[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/kpym666/makefun-news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/kpym666/makefun-news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

# World News in One Image — 27 November 2026

Entry for the [make.fun](https://make.fun) competition
**news-image-20261127**: sum up Friday 27 November 2026's world news
in a single image.

![entry](entry.png)

## What the image shows

The banner names the day — **27 November 2026** — above a six-panel
illustration, with six stories listed below it:

1. **Zelensky: US is delaying** — In a BBC interview from Kyiv, President
   Volodymyr Zelenskyy says the US is focusing too much on the Middle
   East, delaying Patriot air-defence deliveries while Russia intensifies
   its attacks. (BBC, 27 Nov 2026)
2. **EU fails on €45bn loan** — The special EU summit in Brussels ends
   early with no deal on the 2028–2034 budget or a proposed €45 billion
   loan for Ukraine in 2027; 24 of 27 states back the loan, but the
   decision is deferred to the December summit. (European Council, 27 Nov
   2026)
3. **China tests Taiwan drill** — China stages a weeks-long amphibious
   landing drill in Fujian's Dacheng Bay, linking civilian vessels into a
   makeshift floating bridge; satellite images show it, and it is still
   under way on Friday. (Reuters, 27 Nov 2026)
4. **CPTPP adds 3 members** — The CPTPP Pacific trade bloc agrees in
   Hanoi to start accession negotiations with the United Arab Emirates,
   Indonesia and the Philippines. (Reuters, 27 Nov 2026)
5. **Turkey ratifies pact** — President Erdogan formally approves the
   Mecca Joint Defence Agreement with Pakistan and Saudi Arabia,
   completing Turkey's ratification. (Reuters, 27 Nov 2026)
6. **Marquez to retire** — Eight-time MotoGP champion Marc Marquez will
   retire after the final race of the 2026 season in Valencia, his Ducati
   team says. (Reuters, 27 Nov 2026)

## How it was made

The six-panel illustration was generated as one image (no text in the
artwork); the date banner, headlines and captions were overlaid with
Python PIL, so all text is crisp. `main.ts` (Node 22, stdlib only)
copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png` — deterministic,
byte-identical on every run, no network, no randomness — and verifies the
output size and PNG magic bytes.
