# ARCHIVE FEVER — Sitcom Bible (Year 8 History)

## Show Concept
**Title:** *Archive Fever* (Claude-inspired Sitcom · Year 8 History)
**Setting:** Room H2 (the School History Archive) at Raffles Quay Academy, Singapore — filled with maps, timelines, primary-source filing cabinets, and museum glass cases.
**Tone:** Warm, curious, age-appropriate Year 8 mockumentary (ages 12–13). Explain every historical term (*chronology*, *provenance*, *propaganda*, *feudalism*, *primary source*, *significance*) in clear, friendly language the first time it appears. Never invent dates, names, or quotations — take 100% from `lib/topics/<topic>/guide.ts`.

## Recurring Cast & Kokoro Voices
```python
CAST = {
    "arjun":    {"voice": "bm_lewis",   "speed": 0.97},  # Arjun Nair, 13 — Year 8 student who spots source bias immediately
    "ms_patel": {"voice": "bf_emma",    "speed": 0.94},  # Ms Patel — calm, witty History teacher; separates cause from consequence
    "scroll":   {"voice": "bm_george",  "speed": 0.95},  # Scroll — dignified talking parchment who insists on exact dates & provenance
    "tick":     {"voice": "bf_alice",   "speed": 0.96},  # Tick — energetic brass pocket watch who hates out-of-order timelines
    "quill":    {"voice": "am_michael", "speed": 0.98},  # Quill — dramatic feather pen who over-acts royal decrees & gets fact-checked
    "narr":     {"voice": "bm_fable",   "speed": 0.94},  # Dry documentary narrator
}
```

## Comedy Rules
- Kind, thoughtful humour (especially respectful and serious on sensitive topics like Hitler's rise, Mao, and Pol Pot — keep the comedy focused on exam habits, chronology slips, and Quill's over-dramatic storytelling, NEVER joking about victims or atrocities!).
- **Scroll** insists on quoting primary sources verbatim and checking WHO wrote them, WHEN, and WHY.
- **Tick** chimes in whenever someone mixes up centuries or puts an effect before its cause.
- **Arjun** tests every claim with "what's the evidence?" and catches common exam traps.

## Kit (`lessons/engine/hist.js`, prefix `hst` / `HST`)
- `hstDirector(S)` — shots, confessional cams, lower-thirds, pop-in props, screen shake
- Sets: `hstArchive(d.bg)` (Room H2 archive with shelves, timeline banner, Singapore window), `hstStageBg(d.bg)` (dark museum exhibition backdrop)
- Cast: `hstCast(parent, kind)` for `'arjun'`, `'ms_patel'`, `'scroll'`, `'tick'`, `'quill'`
- Title card: `hstTitle(parent, 'Episode N · ...')`
- Props: `hstCard`, `hstQuote` (parchment primary-source box with provenance), `hstTimeline` (animated 3–5 event timeline), `hstCompare`, `hstStamp`, `hstQuizScene`

## Quality Rules
- Strictly sourced from `lib/topics/<topic>/guide.ts` — ZERO invented dates, facts, or quotes!
- Exact quotations verbatim from `guide.ts`, or mark omissions with `…`.
- Explain each historical term the first time it appears; lighter jargon for Year 8.
- Target 1,650–2,000 words (~10.0–13.0 min), 7–8 chapters including cold open, `recap` ("Save yourself some marks"), and `quiz` (5 rapid questions + Practise outro + 2-line sitcom callback stinger).
- Never use single `*` or backticks in `cap` or SVG text (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
