# Changelog

Newest first. Headings: Added, Changed, Fixed, Hotfix, Removed. Rejected ideas go in `docs/decisions.md`.

## 2026-12-29

### Added
- `.gitignore` covering `.env*` (keeping `.env.example`), `node_modules/`, `coverage/`, logs, media files, and `.DS_Store`.
- `.env.example` documenting `LOCAL_ENDPOINT`, `NETWORK_ID`, `MNEMONIC`, and `PROJECT_ENDPOINT` without values.
- `CHANGELOG.md`, `docs/decisions.md`, and `docs/prompts/2026-12-29_codebase-cleanup-tech-debt.md` for git-tracked project memory.

### Changed
- Aligned `README.md` with actual repository contents: fixed `v2_ifps` typo to `v2_ipfs`, marked Goerli links as retired, replaced `<Contract Link>` placeholder with "Not deployed", documented `contracts/legitdocs.sol`, and noted legacy `package.json` script caveats.
- Updated `AGENTS.md` layout and commands to reflect removed `model/` directory and new tracking/config files.
- Formatted `app.json` with consistent 2-space indentation and a trailing newline.
- Updated `TODO.md`: marked the codebase cleanup task complete (2026-12-29) and added a follow-up item for unifying the Solidity toolchain and adding contract tests.

### Fixed
- `contracts/Certification.sol`: removed stray `z` syntax error after the closing brace and removed empty `constructor() public {}` (invalid constructor visibility in Solidity `^0.8.2`).
- `contracts/v4_pdf.sol`: removed useless 10,000-iteration dead loop burning gas in `generateCertificate` and a commented-out constructor.
- `contracts/v5_RBA.sol`: prevented `generateCertificate` from overwriting contract-level `owner` and `adminRole` with `_candidate_name`, and removed commented-out lines.
- `contracts/legitdocs.sol`: fixed `only Owner` modifier typo to `onlyOwner` and replaced non-breaking spaces with standard ASCII spaces.
- `contracts/Mutisignature.sol`: replaced deprecated `var` with `MultiSig storage`, added `public` visibility to `uploadAadhar`, and persisted the `aadhar` argument instead of discarding it.
- `truffle.js`: parsed `LOCAL_ENDPOINT` safely with `new URL(...)` and fallback defaults (`http://127.0.0.1:8545`, `*`) instead of crashing when env vars are unset.

### Removed
- `model/Certificates.js`: removed orphan Mongoose model referencing missing `./mongoose` and `../utils/connection` modules.
