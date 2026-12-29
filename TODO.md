# TODO

## Basic information

This file tracks what this project still needs: features to build and
implementation work to do. Every entry, in either section, must say:

- **Why** — why this is needed at all.
- **When** — when it is needed (the trigger, milestone or date that makes it due).
- **Timeline** — the expected timeline to do it once it is due.

Add new entries under the right section, keep the checkboxes honest, and move
finished entries to the bottom with the date they were done. Record the work in
the commits and in `CHANGELOG.md` where this repo has one.

## Features

Feature work: new capabilities this project should gain. One entry per feature.

_No feature entries yet._

## Implementation

Implementation work: building, fixing, cleaning up and improving what exists.
One entry per piece of work, each with why, when and timeline as above.

- [ ] **Modernise Solidity toolchain and add contract tests** — unify all
  contracts onto one supported Solidity version (e.g. `0.8.x`), rename
  duplicate `Certification` contract definitions, remove/update legacy
  `package.json` server/frontend/rinkeby dependencies, and add a working test
  suite under `test/`.
  - **Why:** contracts currently mix `^0.4.x` and `^0.8.2`, share the same
    contract name (`Certification`), lack tests, and `package.json` targets
    legacy Node/Truffle versions with missing `server.js`/`client/` files.
  - **When:** before the next smart-contract feature iteration or new testnet
    deployment.
  - **Timeline:** one focused session (~2–4 hours) once a local Solidity
    compiler / Hardhat or Foundry toolchain is selected.

## Completed

- [x] **Codebase cleanup, tech-debt removal and optimisation** (done 2026-12-29) —
  cleaned up syntax errors, dead code, security bugs, orphan server files,
  config crashes, and misaligned docs:
  - Fixed `contracts/Certification.sol` (removed stray `z` syntax error and
    empty `constructor() public {}` invalid in Solidity `^0.8.2`).
  - Optimised `contracts/v4_pdf.sol` (removed dead 10,000-iteration loop
    burning gas in `generateCertificate` and commented-out constructor).
  - Fixed `contracts/v5_RBA.sol` (removed `owner`/`adminRole` hijacking in
    `generateCertificate` and commented-out lines).
  - Fixed `contracts/legitdocs.sol` (`only Owner` → `onlyOwner` typo and
    non-breaking spaces).
  - Fixed `contracts/Mutisignature.sol` (replaced deprecated `var`, added
    `public` visibility and state write in `uploadAadhar`).
  - Removed orphan `model/Certificates.js` (referenced missing `./mongoose` and
    `../utils/connection`).
  - Hardened `truffle.js` with `URL` parsing and safe fallback defaults for
    `LOCAL_ENDPOINT` / `NETWORK_ID`; formatted `app.json`.
  - Added `.gitignore` and `.env.example`.
  - Aligned `README.md` (fixed `v2_ifps` typo, replaced `<Contract Link>`
    placeholder, noted retired Goerli testnet, documented `legitdocs.sol` and
    legacy script caveats) and `AGENTS.md`.
  - Added `CHANGELOG.md`, `docs/decisions.md`, and prompt log in
    `docs/prompts/`.
  - **Verified:** JSON parsing (`package.json`, `app.json`), JS syntax check
    (`truffle.js`, `migrations/*.js`), `truffle.js` default-env parsing test,
    Solidity brace/NBSP/syntax static checks, `check-branch-name.sh`,
    `check-large-files.sh`, and `check-tracking.sh origin/master`.
  - **Not verified:** Solidity compilation and Truffle tests (`solc`, `truffle`,
    and `ganache` are not installed on this machine, and no `test/` suite exists
    yet).
  - **Why:** every idea here has gone through multiple iterations and changes
    without a dedicated cleanup pass, so debt and misalignment accumulate.
  - **When:** before the next feature iteration on this repo, or whenever an
    agent next picks this repo up — whichever comes first.
  - **Timeline:** one focused pass; completed in a single sitting.
