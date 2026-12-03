# One Percent Excuse — v2 notes

## What v1 did wrong

v1: "Sorry, I'm out of juice — my internal espresso machine broke, and your endless Zoom marathons finally forced me to file for early retirement." (141 chars)
Round 1: rank 2,349 / 2,515, 35.7% — far outside the top 6. The espresso/Zoom/burnout
angle lost decisively, so v2 abandons it completely: no coffee, no Zoom/meetings,
no burnout, no save-your-work warning, no update gag, no charger-as-plea.

## How v2 was chosen

12 fresh candidates were written (all first-person laptop voice, all about dying at
1% battery) and ranked by six advisors:

| Advisor | Model | #1 pick |
|---|---|---|
| Groq | openai/gpt-oss-120b | C5 (cliff dive) |
| OpenRouter | baidu/ernie-5.5-flash-preview:free (then nemotron free) | 429 rate-limited, all 3 attempts — no vote |
| Nvidia (JUDGE model) | z-ai/glm-5.3-flash | **C6** |
| Cloudflare | @cf/meta/llama-3.3-70b-instruct-fp8-fast | C8 (47 tabs) |
| OVHcloud | Qwen3.6-27B | C12 (ghosting); C6 #2 |
| Cohere | command-a-03-2025 | **C6** |

C6 won twice at #1 — including the judge model itself, treated as decisive — and
placed #2 at OVHcloud. C8 was the only other multi-advisor contender (Cloudflare #1,
judge #2). C6 beat C8 head-to-head in 3 of the 5 advisors that voted.

## The winning line

"I saved my last one percent for this speech. The charger was right there. I chose drama."

Why it wins, per the judge's own criteria: the laptop owns its battery (it *saved*
the last percent), its user (the audience for the speech), and its last moment;
the comic turn is the confession-then-button ("The charger was right there. I chose
drama."); it fits in one breath at 88 characters; and the angle is fresh — the
charger is the straight man, not the gag. The judge model noted the speech *is*
the line itself, a neat meta touch, and that the three clipped beats are already
tight, so the candidate was submitted verbatim rather than reworded.

## Verification

- Entry measured with node/wc, never trusted from a char claim (see commit).
- `MAKEFUN_OUTPUT_DIR=<tmpdir> node main.ts` then `cmp` output vs entry.txt.
- main.ts resolves repo paths from its own location (MAKEFUN_BOT_DIR override),
  writes only to MAKEFUN_OUTPUT_DIR (default /output), no relative paths.
