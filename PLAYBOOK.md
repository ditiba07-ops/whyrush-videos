# WhyRush video playbook

WhyRush makes 25-35 second vertical explainers that answer "Why is it like that?" about everyday things.

## Make one video
1. `git pull`, then `tools/setup.sh`.
2. Take the first unticked topic in TOPICS.md whose slug has no folder in `src/`. If none is left, invent a fresh one in the same spirit and add it.
3. **Check the facts** with a quick web search (two solid sources). Drop or soften any claim you cannot confirm. Avoid popular myths. Avoid medical, political, tragic or brand topics. If a fact is only true in one country or region, say so in the script and show it in an on-screen tag (viewers are from all over the world).
4. Create `src/<slug>/`:
   - `script.txt`: 7-9 lines, one per scene, 65-90 words in all. Line 1 is the hook and must surprise. Include one twist. End with a short payoff. Write years and numbers as words; map them back for captions with `SHOW`.
   - `scenes.js`: starts with `SHOW={...};`, defines `const S=[(t,d)=>{...}, ...]`, exactly one function per script line. `t` = seconds since the scene began, `d` = its length.
   - `sfx.txt`: `<scene> <seconds> <whoosh|crack|pop|clang|ding|kick> <volume .1-.4>`
   - `caption.txt`: one question, one teaser, exactly 5 hashtags, starting #whyisitlikethat
5. `tools/build.sh <slug> voice` prints line timings. Aim for a 25-35 s total.
6. `tools/build.sh <slug> stills 1.2 4.5 ...` (about 10 moments), then LOOK at the sheet. Fix overlaps, cut-off text, wrong physics, dull or empty scenes.
7. `tools/build.sh <slug> full`, then look at frames taken from the finished file.

`src/golf-ball-dimples/` is the model to follow. Match its quality: every scene shows the idea moving, not a still picture with words.

## Drawing rules
- Canvas 1080x1920, centre CX=540, CY=780. Keep important things in y 200-1300 and x 60-1000. Captions sit at y 1440. Leave below 1550 plain.
- Helpers in `tools/engine.js`: sky, cloud, tag, txt, arrow, glow, person, rr, pr (eased progress), back (pop-in), mix, cl, ss, colours in C.
- `back(0)` is slightly below 0: never pass it to a radius without a guard.
- Never draw real logos, brands, characters or real people. No images of injury or death.

## Finish
- Tick the topic in TOPICS.md. Keep only the 5 newest files in `videos/` (git rm older ones). Commit and push to main.
