# NOMAD

[Start here](START_HERE.md) · [Contributor instructions](AGENTS.md) · [Changelog](CHANGELOG.md) · [Delivery board](https://app.notion.com/p/43af16f2d244819f8713c09603a819f8?v=43af16f2d24481b18161000c575d128a)

**Resuming work?** Check the GitHub issue, linked branch and latest pull request for changes, tests, blockers and next steps. Notion holds the manifesto, ideas, research and product roadmap.

[First build · GitHub #1](https://github.com/SamuelLeeman/NOMAD/issues/1) · [Codex launch prompt](https://app.notion.com/p/43af16f2d24481e5a02dc7e53bbb7334?pvs=204) · [Manifesto](https://app.notion.com/p/43af16f2d2448156bc1ed349767ab7c5?pvs=204)

[Read the current bodyweight-only proposal](NOMAD_PLAN.md) · Planning only. This proposal supersedes earlier experiments.

Your personal workout in your pocket. One spot, no gym, no signal.

## Try the browser preview

For the 3D deck, run this from the repository root and visit http://localhost:3000 in the same browser profile each time.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory preview
```

Choose **A · Press first**, **B · Legs first** or the original ten-card **Demo**. A and B are experimental, self-paced sessions estimated at 20 minutes. Do the opening pair twice, the support pair twice, then skip the optional trunk card if short on time. Rest as needed.

Edit the number before Done. For each-side work, use the same number on each side and log once. Time side planks yourself. Technique shows instructions and a checkbox to record the easier option. Turning a card never logs work. Undo reopens the previous card during a session.

Refresh pauses an unfinished session. History → Reset workout history clears saved results, including imported demo history. Storage is specific to this browser and origin. File URLs and private browsing can limit persistence.

For the optional browser test, with Python Playwright and /usr/bin/chromium available, run `python3 tests/browser.py` against that server. It uses synthetic results and refreshes screenshots under tests/.

[Research and sources](RESEARCH.md) · [Paper trial](DECK.md) · [Notion](https://app.notion.com/p/43af16f2d24481478cdcc833948396df)

### Level 1 cardboard deck

Start deals the first card. Technique turns it over and Back to reps or seconds restores the front. The artwork uses a single Blender mesh and embedded kraft texture. The Nomad stamp, controls and text are HTML and SVG. Reduced motion changes faces instantly. If WebGL or the model is unavailable, the workout uses a flat card.

Opening preview/index.html directly can block asset loading. To package the same preview with all assets embedded, run `python3 art/standalone.py > Nomad.html` and open Nomad.html in a browser.

[Front](tests/front.png) · [Reverse](tests/reverse.png) · [Desktop](tests/desktop-card.png) · [Motion recording](tests/motion.mp4)

### Rebuild assets and verify

Prebuilt assets are included. To regenerate the model with Blender 4.3.2 and bundle the renderer, run from the repository root.

```sh
blender -b -t 2 --python-exit-code 1 -P art/card.py
npm install --no-save --no-package-lock three@0.180.0 esbuild@0.25.10
sh art/build.sh
```

The model uses XY for the card surface and Z for thickness. The exporter preserves these axes for the orthographic camera. See [Three.js licence](preview/THREE-LICENSE.txt).

With the local server running, install Python Playwright and Pillow and make Chromium available at /usr/bin/chromium. Run `python3 tests/browser.py` and `python3 tests/motion.py`. The latter uses software WebGL, checks both rendered surfaces, interrupts transitions, tests reduced motion and simulates unavailable assets and WebGL. Repeat on a phone to assess touch response and frame pacing.

### Training data and recovery

[Issue #5](https://github.com/SamuelLeeman/NOMAD/issues/5) follows the [field sessions](https://app.notion.com/p/43af16f2d24481a2b5bef755966da667) and [movement notes](https://app.notion.com/p/43af16f2d244811a913ff30f401660f1). No automatic timer or progression is applied.

- In [training.js](preview/training.js), exercise IDs identify instructions, family, unit, side handling, limitations and easier options. Squat and knee press-up are compatibility records for Demo only.
- Templates own ranges and repeated blocks. The resolver validates units and doses and expands passes into distinct ordered positions. To add a workout, add a template referencing movement IDs. The picker and card count come from the templates.
- A session stores its resolved plan, current draft and ordered results together under `nomad.v2`. The result count determines the next card. Each result links a position to the variant and actual amount, with null for a skip. History keeps the plan as played. Keep IDs stable when editing the library.
- On first load without v2, the preview imports active and finished `nomad.v1` demo records. The old key stays untouched until reset. Use one tab at a time. Sessions stay on this browser profile.

Run `node tests/training.js` for template validation and `python3 tests/field.py` against the running preview for A/B, saved edits, migration and synthetic screenshots. Browser prerequisites are above.

## Proposed experience
Set level and days once. Choose time today. Accept a suggested full-body deck. Each custom card gives one action. Flip for technique, tap Done to log and reveal the next. Finish with an effort check. History shapes the next session.

Plan the workload before shuffling. Keep card unlocks separate from physical progression. Explore Blender artwork, special editions and optional Shakedowns once the training format is understood.
