# Decisions

Append-only, newest first. Never rewrite an old entry; add a new one that replaces it.

## 2026-12-29 — Codebase cleanup scope & deferred items

- **Status:** changed
- **Context:** While executing the scheduled cleanup pass in `TODO.md`, we found several concrete bugs (syntax errors, an ownership-hijacking bug in `v5_RBA.sol`, a dead 10,000-iteration gas-burning loop in `v4_pdf.sol`, an orphan `model/Certificates.js`, missing `.gitignore`/`.env.example`, and crashing `truffle.js` env parsing) alongside larger structural debt (mixed Solidity `^0.4.x` vs `^0.8.2` pragmas, duplicate `Certification` contract names, legacy `package.json` dependencies targeting Node 8/Truffle/Rinkeby, `Mutisignature.sol` filename typo, mixed MIT/GPL-3.0 SPDX headers, and no `test/` suite).
- **Options considered:**
  1. **Targeted cleanup (chosen):** Fix all concrete bugs, dead code, security issues, config crashes, missing repo hygiene files, and docs misalignment without rewriting the toolchain or changing filenames/artifacts blindly.
  2. **Full toolchain migration:** Upgrade all contracts to Solidity `0.8.x`, rename contracts and `Mutisignature.sol`, replace Truffle with Hardhat/Foundry, regenerate artifacts, and rewrite `package.json`/`package-lock.json`.
- **Decision:** Choose option 1 for this PR and track option 2 as an explicit follow-up in `TODO.md`.
- **Why:**
  - `solc`, `truffle`, and `ganache` are not installed in this environment, so regenerating `build/contracts/Certification.json` or rewriting `package-lock.json` without running a real compiler/install would risk unverified breakage.
  - Renaming `Mutisignature.sol` or changing SPDX license headers on existing files is either a breaking path change or a licensing change that should be decided explicitly by the repo owner.
  - Keeping `package.json` dependencies intact avoids churning a 350 KB `package-lock.json` while still documenting legacy script caveats honestly in `README.md` and `AGENTS.md`.
- **What would make us revisit it:** When starting the next smart-contract feature iteration or choosing a modern compiler/test runner (Hardhat or Foundry) on a machine with Node/Solidity tooling ready.
