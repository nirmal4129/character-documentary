---
name: character-documentary
description: >-
  Produces 100% code-driven 2D vector, articulated cutout, Hybrid 3D Toon, and
  precision motion-graphics documentaries blending @Borninlore visual
  storytelling, growkaz-cutout-tales puppet kinematics, and lemo-opuscar motion
  engineering, rendered deterministically at 1080p via headless Chromium CDP and FFmpeg.
---

# Character Lore Documentary (`@Borninlore` — 100% Code-Driven 2D Animation)

Produce retention-engineered, second-person animated documentaries (**"What if you were born as...?"**) and creator/historical lore films built **100% programmatically in code**—combining **the best visual craft of `@Borninlore`**, **the cutout character kinematics & overlay clarity of `growkaz-cutout-tales`**, and **the precision motion graphics, 2.5D camera/HUD systems, and directing discipline of `lemo-opuscar`**. Rendered deterministically frame-by-frame to `1080p` MP4 via headless Chromium (`chrome-headless-shell` CDP) and FFmpeg.

## Core Rules (Non-Negotiable)

1. **Unified 3-Pillar Code Engine (Zero AI Raster Generation)**:
   - **Never use AI pixel/raster image generators** (`image-generator` / Flux / Midjourney). Draw every world, prop, character, and infographic procedurally using crisp ink-outlined vectors, articulated cutouts, Hybrid Three.js 3D Toon+Outline environments (`three_toon_helpers.js`), and precision motion-graphics primitives (`motion_graphics_lib.js` + `post_crt.js`).
   - **One Canonical Runtime**: **HTML5 Canvas 2D (`lore_canvas_lib.js` + `motion_graphics_lib.js`) + Three.js Toon (`three_toon_helpers.js`) + WebGL2 CRT Post-Pass (`post_crt.js`) + Headless Chromium CDP (`render_canvas_mp4.mjs`) -> FFmpeg**.
2. **Curated `@Borninlore` Narrative & Visual Spine**:
   - **Act 0 — Flash-Forward Hook (`0:00–0:14`)**: Animated adult portrait + open bold Cinzel serif title (`NAME` + `(that's you)`) + strike-through `TO-DO LIST` + dramatic conflict/foreshadowing (`2.0–3.2 s` per shot).
   - **Transition — Multi-Shot `◀◀ REW` Glitch**: Rapidly rewinds previous frames overlaid with WebGL2 CRT scanlines/tape-tracking tears (`post_crt.js`) + `◀◀ REW` badge into age `0`.
   - **Act 1 — Chibi Origin & Vanishing Props**: Shift from **7.5-head cel-shaded adult** to **chibi rounded baby**; run the **"No X, No Y, Not even Z"** dashed ghost outline gag + glowing doorway light cone & looming shadow / analytics dossier.
   - **Acts 2–N — Chapter-Structured Fusion Escalation**: `@Borninlore` serif Chapter Cards alternating with `growkaz-cutout-tales` multi-character acting + `lemo-opuscar` Swiss grids, Blueprint draw-on curves, Hologram HUD target locks & monospace scrambling stats, and `IsoStage` 3D bar dioramas.
   - **Outro — Callback + Storybook Poll**: Moral dilemma callback + dark frosted poll card + open candlelit storybook outro (`4–5 s` BGM breathing tail).
3. **Voiceover Is the Master Clock**: Extract word/pause timestamps (`scripts/analyze_voiceover.py`) and bind every prop vanish, stamp slam, strike-through, door swing, shadow loom, and SFX to exact spoken onsets (`±30 ms`).
4. **10 Motion Engineering Guarantees**:
   - Deterministic pure `renderFrame(t)` (no `Date.now()`, no `Math.random()`—use `seededRand()`).
   - Spring overshoot (`springPop`) and cubic/back easings on every entrance; never raw linear pops.
   - Stagger secondary elements (`3–6 frames` / `120–200 ms`).
   - Motion within the first `15 frames`; never leave any frame static `> 1.5 s` (continuous 2.5D multi-plane parallax, idle breathing `±2.5 px`, natural blinking `~3.7 s`, weather particles, camera drift).
   - Multi-plane depth separation (`sky 0.1x`, `far 0.35x`, `mid 0.7x`, `char 1.0x`, `fg 1.35x`) + exponential-decay impact shake.
5. **Broadcast Audio & Visual QA Gates**: Mix voiceover (`0 dB`), SFX (`-8 to -15 dB`), and music bed (`-19 to -22 dB`) to **`-14.0 LUFS ± 0.5 LU`** and **`<= -1.0 dBTP`**. Always render preview frames and inspect them visually before full MP4 encode.

## Reference Library (Load as Needed)

- [`references/borninlore_analysis.md`](./references/borninlore_analysis.md) — Complete frame-by-frame dissection of `@Borninlore` (`Ghost` 6fps, `Kratos` 4fps, `CJ` 4fps, `Doom Slayer` hooks, shot lengths, LUFS, vector construction).
- [`references/style_and_motion_guide.md`](./references/style_and_motion_guide.md) — Skeletal puppet math (Chibi vs Adult 7.5-head rigs), era palettes, typography, doorway light/shadow geometry, and transition specs.
- [`references/cutout_animation_craft.md`](./references/cutout_animation_craft.md) — Two-segment keyframed `POSES` / `EXPR` state machine (`poseAt`/`exprAt` smoothstep), clipped 1-tone `shade()`, `seed`-desynced micro-life, typewriter speech bubbles, 5-star ratings, `qlist`/`flow`/`counter` overlays, and `9:16` Shorts framing.
- [`references/scriptwriting_and_factual_rigor.md`](./references/scriptwriting_and_factual_rigor.md) — Historical & true-story documentary script rigor (`130–160 WPM`, primary-source verification, zero invented dialogue/motives, clean read-aloud narration).
- [`references/storyboard_and_assets.md`](./references/storyboard_and_assets.md) — `character_bible.json`, `storyboard.json`, 15 procedural visual devices, Remotion/Motion Canvas/HTML5 Canvas adapters, and audio mix table.
- [`references/lemo_opuscar_motion_styles.md`](./references/lemo_opuscar_motion_styles.md) — Motion graphics, Treatment-First directing, J/L cuts, Swiss/Blueprint/HUD/Isometric/CRT-Cel/Rubber-Hose engines (`scripts/motion_graphics_lib.js` & `scripts/post_crt.js`), and readability formula.
- [`references/github_skills_patterns.md`](./references/github_skills_patterns.md) — 3-Pillar Architecture Specification (`@Borninlore` + `growkaz-cutout-tales` + `lemo-opuscar` integration map).

## 3-Perspective Consistency & Reliability Standard

Every generated video must pass three craft lenses before final encode:
- **Viewer Lens**: Hook title appears cleanly over dark contrast within `1.0 s`; zero prop/rail/badge overlap on faces or stamps (`REC` / pills never collide with `@borninlore`); every sentence triggers a visible visual beat (`1.5–3.2 s`).
- **Video Editor Lens**: `analyze_voiceover.py` always produces real `words.json` millisecond alignment (never `0 words` silent fallback); `loadWordClock()` / `wordTime()` drive cuts, stamps, and `getMouthOpen()` lip-sync; `sfx_and_mix.py --outro-pad` gives `3.5–5 s` BGM breathing room after the final question; `final_mix.wav` measures `-14.0 ± 0.5 LUFS` and `<= -1.0 dBTP`.
- **Animator & Technical Director Lens**: Reuse `scripts/three_toon_helpers.js` (`createToonEngine`, `createWindowGobo`) for unobstructed 3D cel-shaded rooms/desks/cribs; use `drawArticulatedBoomMic` and sculpted 5-fingered hands (zero floating sticks); drive distinct rig action states per beat (`talking`, `editing`, `sipping`, `defending`); `render_canvas_mp4.mjs` captures JS exceptions via CDP and writes MP4s atomically (`.tmp.mp4` -> rename) so interrupted renders never leave corrupt files.

---

## Code-Driven Production Pipeline

### Stage 1: Intake, Lore / Fact-Check & Timed Script
Confirm or collect in one short turn:
1. **Title, Mode & Target Duration** (e.g., *"What If You Were Born as [Character]?"* or a historical/real-life documentary, `16:9` or `9:16` Shorts, `1–8 min`).
2. **Script & Voiceover**:
   - **Title-Only Mode**: Research canonical lore or verify primary historical sources via `search_web` (following [`references/scriptwriting_and_factual_rigor.md`](./references/scriptwriting_and_factual_rigor.md) — `130–160 wpm`, active verbs, zero *"Welcome back"* filler, no timestamps/headings in spoken text), then ask the user for the generated voiceover WAV/MP3 (unless TTS is configured).
   - **Script/Audio-First Mode**: Use user-supplied script + voiceover verbatim.

### Stage 2: Voiceover Analysis & Treatment-First Scene Plan
1. Run [`scripts/analyze_voiceover.py`](./scripts/analyze_voiceover.py) (`--audio ... --script script.txt --out data/words.json`) to extract exact duration (`ffprobe`), `faster-whisper` word timestamps, pauses, and sentence blocks.
2. Author **`TREATMENT.md`** (3 candidate structures + chosen hook/turn/echo ending, benchmark learn/don't-take, shot framing + `4+` camera moves rationale, second-by-second BPM beat grid, sound table with `>= 2` silences & J/L-cut `pre_lap` cues), `character_bible.json`, and `storyboard.json` locking every beat (`2.0–4.5 s` median shot) to audio timestamps.
3. Run [`scripts/check_readability.mjs`](./scripts/check_readability.mjs) (`--storyboard storyboard.json`) to verify every title, label, and bubble meets `hold >= max(1.8s, chars / 15 + 1.5s)`.

### Stage 3: Author Modular 2D Vector & Motion Graphics Code (`index.html` + `film.js`)
Scaffold from [`examples/html5_canvas_template/`](./examples/html5_canvas_template/index.html) and copy [`scripts/lore_canvas_lib.js`](./scripts/lore_canvas_lib.js) plus (when using HUD/blueprint/Swiss/isometric/CRT motion graphics) [`scripts/motion_graphics_lib.js`](./scripts/motion_graphics_lib.js) & [`scripts/post_crt.js`](./scripts/post_crt.js) into the project folder:
- Define custom character costumes/armor/hair/props as reusable JS vector functions wrapping `drawChibiRig` and `drawAdultCelRig`.
- Build each scene as a multi-plane parallax or **Hybrid 3D Toon (`three_scenes.js` with `OutlineEffect`)** function (`sky -> 3D room/desk/crib -> articulated characters/props -> foreground -> overlays`) exposing `window.renderFrame(t)` as a pure function of `t` and `window.READY = true`.
- **Anatomical Rig & Mechanical Prop Craft (Zero Floating Sticks)**:
  - **Lineless `@Borninlore` Visual Identity + `growkaz-cutout-tales` Body Kinematics**: Keep `@Borninlore` anatomy & costume visuality (sculpted hexagonal jawlines, chin-cast neck shadows, tired eye shadows, almond eyes, dark swoop hair, signature outfits/headphones) cleanly **100% lineless (`outlineWidth = 0`, zero outer contour strokes OR colored rim-stroke outlines!)** shaded strictly via clipped interior 2-tone gradients (`fillTwoToneShape`), while driving **both 2-segment arms, elbows, 5-fingered sculpted hands, torso lean, baby squash-and-stretch, and 2-bone IK onto 3D-projected props (`crib rail` / `keyboard keys`)** through GrowKaz `poseAt`/`exprAt` smoothstep interpolation + `words.json` lip-sync (`mouthOpen`).
  - **Minimalist Word Placement (`1` Headline per Beat)**: Avoid multi-box HUD clutter—keep only concise 1–4 word editorial headlines/badges so negative space breathes without losing narrative impact.
  - Props are mechanically rigged or hand-clasped without outlines: studio boom mics (`drawArticulatedBoomMic`), iced coffees, editing rigs, and NLE timelines.
  - Drive hero and supporting rigs through explicit smoothstep action transitions per beat (`studio` -> `explain` -> `defend` -> `reach` -> `slam` -> `slump` -> `present`), pairing `motion_graphics_lib.js` templates for **Characters (`fillTwoToneShape`)**, **Environments (`drawHaloBackdrop`, `drawParallaxParticles`, `IsoStage`)**, **Words (`drawKineticWordLine`, `drawWordFlashStamp`, `drawClipRevealText`)**, and **Pixels (`drawPixelSprite`, `drawPixelBurst`)**.

### Stage 4: Audio Mix (`-14 LUFS`), Character Alignment & 30s Loop Engineering QA
1. Build `audio/final_mix.wav` with [`scripts/sfx_and_mix.py`](./scripts/sfx_and_mix.py).
2. Ensure every named character rig matches canonical silhouette, emblems, weapons, and armor (e.g., shoulder iconography, angled combat stances rather than stiff T-poses, consistent scars/hair across ages, macro close-up framing filling `70%+` of frame where appropriate).
3. Run fast full-duration **1 fps `--preview` Sweep BEFORE encoding full length** (costs ~10–15 seconds total vs 10 minutes!):
   ```bash
   # Pass comma-separated every-second samples 0,1,2,...,N-1 to inspect EVERY second before encoding!
   node /home/nirmal/.agents/skills/character-documentary/scripts/render_canvas_mp4.mjs \
     --dir /path/to/project --preview --samples 0,1,2,3,4,5,...
   ```
   Tile into `3x3` contact sheets via `ffmpeg`, inspect EVERY second (`read_file`), and **fix all flaws before running the final encode**:
   - **Zero 3D Gobo / Mesh Lens Blockers**: Any invisible shadow caster (`createWindowGobo`) MUST disable `OutlineEffect` (`outlineParameters = { visible: false }`) and sit strictly above `cam.position.y` (`y >= 7.6`).
   - **Zero Bent-Arm Pinches & Zero Off-Frame Split Stumps**: Always overlap rounded cap radii (`-w * 0.45`) inside two-segment elbow joints (`_cutoutArm` / `drawTwoSegSleeveArm`) and keep gesture hand endpoints strictly inside panel bounds.
   - **Zero Text-Strike / Modal Collisions & Safe Bounds**: Measure `ctx.measureText(label).width` before painting highlighter/strike bars *behind* text; keep `drawTargetLock`/HUD tags within `1080p` title-safe bounds (`y >= 135`, `x >= 72`, avoid duplicate top-left stamps); mount claim modals above chart cliffs; dim background props behind foreground cards.
   - **Monotonic Counter Climbing**: Roll numeric counters strictly upward via `rollUpFrom` so numbers never jump higher then drop backward.
   - **Eyes Consistency & Open-Eye Cuts**: Match eye style across age states and offset blink phases away from cut points; keep outro poll cards animated and lineless.

### Stage 5: Final Deterministic 1080p Render & Verification
Stream all `24 fps` frames from headless Chromium directly into FFmpeg:
```bash
node /home/nirmal/.agents/skills/character-documentary/scripts/render_canvas_mp4.mjs \
  --dir /path/to/project --render --dur 183.3 --fps 24 \
  --audio /path/to/project/audio/final_mix.wav \
  --out /path/to/project/output/final.mp4
```
Verify with `ffprobe` (`1920x1080`, `24 fps`, `yuv420p`) and `ffmpeg loudnorm` (`-14.0 ± 0.5 LUFS`, `<= -1.0 dBTP`).
