# YingSight Public Pages Release Repository — Agent Guardrails (`AGENTS.md`)

> **CRITICAL ANTI-BYPASS RULE**: This repository (`Ygh2o96/zhuirui-csrc-tracker-preview`) is a **read-only compiled static deployment mirror** for `https://www.ying-sight.com/`.
> **Authoritative Source of Truth**: `Ygh2o96/yingsight-pipeline` (`main`, local checkout `/Users/jerryying/yingsight-pipeline`) — read its root **`AGENTS.md`** before making ANY change!

---

## 1. Mandatory Rules for Codex / Codex Dot (`Dworty`) & All Agents

1. **NEVER Edit `data/*.json`, `app.js`, `styles.css`, `index.html`, or `*.js`/`*.css` Directly Here**:
   - Every data or UI update MUST be authored in `Ygh2o96/yingsight-pipeline` (`overrides/*`, `scripts/*`, `web_mvp/*`), rebuilt via:
     ```sh
     PYTHONPATH=scripts:. python3 scripts/reproject_v5_datasets.py
     python3 ops/check_repository.py
     python3 scripts/stage_public_site.py web_mvp /path/to/zhuirui-csrc-tracker-preview
     ```
     committed & pushed to `yingsight-pipeline` (`main`), and then staged + pushed here.
   - Always run `git pull --ff-only origin main` (or `git pull --rebase`) on BOTH repositories before committing.
2. **Enforced CI Anti-Regression Gate (`.github/workflows/pages.yml`)**:
   - Every push to `main` runs the automated **YingSight v5 Invariant & Anti-Regression CI Gate** before deploying to GitHub Pages. A push is rejected automatically if:
     - Any dataset drops below live v5 floor counts (`csrc_tracker_public >= 859`, `fee_roster >= 128`, `offering_dossiers.offers >= 6`, `cornerstoneCoverage >= 124`, `transaction_cases >= 456`, `ipo_microstructure.deals >= 124`).
     - `csrc_tracker_public.json` and `sponsor_leaderboard_demo.json` timestamps diverge.
     - `ipo_microstructure.json` fails 4-pillar orthogonal mandate conservation (`inst_buyers`, `strategic_corp`, `state_policy`, `conduit_spv` sum = `100%`), reintroduces legacy `global_industrial` / `policy_conduit_spv` keys, fails 6-slice blast-out or `hkpo + intl == totalAllocated` conservation, or fails Pillar-to-PrimaryTrack conservation.
     - Any banned hype / self-validation / subjective word appears (`绝对`, `龙头`, `第一`, `最大`, `霸主`, `王牌`, `果链`, `黄金赛道`, `独角兽`, `围飞`, `庄股`, `严肃`, `活水`, `正规军`, `快钱`, `托底`, `成色`, `含金量`, `100% 守恒`, `后验实证`).
     - Any asset `?v=<sha16>` hash in `index.html` or `sponsor_leaderboard_demo.js` drifts from the staged file contents.
3. **Public Serve Surface**:
   - `.github/workflows/pages.yml` explicitly copies only the allowlisted 25 public files + `CNAME` + `.nojekyll` into `_site/`. This `AGENTS.md` file is kept at repo root for agent governance and is never published to `ying-sight.com`.
   - After pushing, wait for `Deploy Pages` to succeed and verify `25/25 OK` via `python3 /Users/jerryying/yingsight-pipeline/ops/verify_served.py <this_checkout>`.
