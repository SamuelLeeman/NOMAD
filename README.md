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

Start the self-paced ten-card deck. Edit reps before Done. Refresh pauses an unfinished session. History → Reset demo data clears finished sessions. Storage is specific to this browser and origin. File URLs and private browsing can limit persistence.

For the optional browser test, with Python Playwright and /usr/bin/chromium available, run `python3 tests/browser.py` against that server. It uses synthetic results and refreshes screenshots under tests/.

[Research and sources](RESEARCH.md) · [Paper trial](DECK.md) · [Notion](https://app.notion.com/p/43af16f2d24481478cdcc833948396df)

### Level 1 cardboard deck

Start deals the first card. Technique turns it over and Back to reps restores the front. The artwork uses a single Blender mesh and embedded kraft texture. The Nomad stamp, controls and text are HTML and SVG. Reduced motion changes faces instantly. If WebGL or the model is unavailable, the workout uses a flat card.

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

## Proposed experience
Set level and days once. Choose time today. Accept a suggested full-body deck. Each custom card gives one action. Flip for technique, tap Done to log and reveal the next. Finish with an effort check. History shapes the next session.

Plan the workload before shuffling. Keep card unlocks separate from physical progression. Explore Blender artwork, special editions and optional Shakedowns once the training format is understood.
