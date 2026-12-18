# NOMAD

[Start here](START_HERE.md) · [Contributor instructions](AGENTS.md) · [Changelog](CHANGELOG.md) · [Delivery board](https://app.notion.com/p/43af16f2d244819f8713c09603a819f8?v=43af16f2d24481b18161000c575d128a)

**Resuming work?** Check the GitHub issue, linked branch and latest pull request for changes, tests, blockers and next steps. Notion holds the manifesto, ideas, research and product roadmap.

[First build · GitHub #1](https://github.com/SamuelLeeman/NOMAD/issues/1) · [Codex launch prompt](https://app.notion.com/p/43af16f2d24481e5a02dc7e53bbb7334?pvs=204) · [Manifesto](https://app.notion.com/p/43af16f2d2448156bc1ed349767ab7c5?pvs=204)

[Read the current bodyweight-only proposal](NOMAD_PLAN.md) · Planning only. This proposal supersedes earlier experiments.

Your personal workout in your pocket. One spot, no gym, no signal.

## Try the browser preview

Open [preview/index.html](preview/index.html) from a local checkout in your browser. For consistent local storage, run this from the repository root and visit http://localhost:3000 in the same browser profile each time.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory preview
```

Start the self-paced ten-card deck. Edit reps before Done. Refresh pauses an unfinished session. History → Reset demo data clears finished sessions. Storage is specific to this browser and origin. File URLs and private browsing can limit persistence.

For the optional browser test, with Python Playwright and /usr/bin/chromium available, run `python3 tests/browser.py` against that server. It uses synthetic results and refreshes screenshots under tests/.

[Research and sources](RESEARCH.md) · [Paper trial](DECK.md) · [Notion](https://app.notion.com/p/43af16f2d24481478cdcc833948396df)

## Proposed experience
Set level and days once. Choose time today. Accept a suggested full-body deck. Each custom card gives one action. Flip for technique, tap Done to log and reveal the next. Finish with an effort check. History shapes the next session.

Plan the workload before shuffling. Keep card unlocks separate from physical progression. Explore Blender artwork, special editions and optional Shakedowns once the training format is understood.
