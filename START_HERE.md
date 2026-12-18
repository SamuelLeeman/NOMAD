# Start here

[Contributor instructions](AGENTS.md) · [Changelog](CHANGELOG.md) · [Delivery board](https://app.notion.com/p/43af16f2d244819f8713c09603a819f8?v=43af16f2d24481b18161000c575d128a)

**Resuming work?** Read the latest checkpoint on the matching Notion card, then check the linked issue, branch and open PRs. [First work card](https://app.notion.com/p/43af16f2d24481baa0b7d6664252197d?pvs=204). If Notion is unavailable, use GitHub issue and PR updates and flag any missing context.

[First build · GitHub #1](https://github.com/SamuelLeeman/NOMAD/issues/1) · [Codex handover](https://app.notion.com/p/43af16f2d24481e5a02dc7e53bbb7334?pvs=204) · [Manifesto](https://app.notion.com/p/43af16f2d2448156bc1ed349767ab7c5?pvs=204)

[Read the current bodyweight-only proposal](NOMAD_PLAN.md) · Planning only. This proposal supersedes earlier experiments.

Samuel is designing a personal mobile training system for trips with no gym or phone signal. Discovery only. No platform selected or field results yet.

1. Read [the overview](README.md), [pilot](DECK.md) and [evidence](RESEARCH.md). Check [Notion](https://app.notion.com/p/43af16f2d24481478cdcc833948396df) for newer decisions. If unavailable, state that gap.
2. Inspect the current tree, branches, issues and open PRs before coding. Preserve unrelated work. Use one small branch per change. Update the Notion work card with what changed, checks run and next action.
3. Implement issue #1 when asked in the development chat. Use DECK.md for the five movement descriptions and ten-card order only. Start self-paced, without the trial clock. Paper trials can run alongside the prototype. The issue defines acceptance. Keep later features out of this PR.

## Fixed intent
One spot, bodyweight only, custom cards, technique on reverse, history and tailored progression. After installation, all instructions, sounds, timers, history and session generation must work in flight mode. Keep personal logs on device and out of Git.

## Proposed implementation contract
- Save a versioned session plan with ordered card IDs, variants, doses, rest and optional events before revealing card one. Preserve order through restart. Save each result atomically with the next position.
- Technique toggles faces without advancing. Done records actual work with a fast correction option. Undo reverses one result. Pause freezes the timer. After unexpected closure resume paused. Never count missed intervals.
- Test repeated taps, locked screen, interrupted storage writes, muted audio, enlarged text, swaps and offline relaunch. Completing twice must produce one history entry.
- Separate training prescriptions from artwork. Render Blender fronts and backs once, overlay accessible live text. Prototype kraft cardboard first. Explore ten cosmetic tiers, original Bronson-inspired pen sketches and Tyson-inspired boxing themes later. Clear rights before distributing branded material.
- Open choices include native vs installed web app, ranking rules and recovery after hard gym days. No account, server or AI service needed for the pilot.
