# CertiLedger: guide for AI agents

Shared rules: [kadeep47/agents-workflow](https://github.com/kadeep47/agents-workflow) `AGENTS.md` (a private rule book; if you can't open it, the rules below are enough to work here). This file adds what is specific to this repo and wins on conflicts.

## What this is
Ethereum smart contracts (Solidity, Truffle) for issuing and verifying digital certificates, in several variants: simple storage, IPFS, access control, PDF storage, role-based access and multi-signature approval. The historical deployed examples were on the Goerli testnet, which is now shut down.

## Layout
- `contracts/`: Solidity contracts, one file per variant (mixes `^0.4.x` and `^0.8.2`).
- `migrations/`, `truffle.js`: deployment scripts and network config.
- `build/contracts/`: compiled artifact (`Certification.json`).
- `docs/`: decision log (`docs/decisions.md`) and prompt logs (`docs/prompts/`).
- `CHANGELOG.md`, `TODO.md`, `app.json`, `.env.example`, `.gitignore`: tracking and config.

## Commands
- Install: `npm ci` (⚠️ legacy `package.json` dependencies target older Node/Truffle versions)
- Local chain: `npm run ganache`
- Deploy locally: `npm run contract-deploy`
- Test: `npm test` (expects a `test/` folder, which is not in the repo yet)
- Legacy scripts `npm start` (`server.js`), `npm run deploy` (retired `rinkeby`), and `npm run heroku-postbuild` (`client/`) reference removed files or retired networks.

## Repo rules
1. Test first; contract changes need a Truffle test before they're done (note: no `test/` suite exists yet).
2. Public repo: anyone can read it. Never commit secrets, `.env` files, personal data or employer code, and open a PR for every change; the owner reviews and merges.
3. Never commit private keys, mnemonics or RPC URLs with API keys; use `.env` and keep a `.env.example`.
4. Testnets and local chains only; never deploy to mainnet.
5. The default branch is `master`. Branch per change named `<type>/<YYYY-MM-DD>_master/<short-description>`, PR into `master`.

## TODO

`TODO.md` tracks this repo's feature and implementation work. Check it before starting work, and keep it current: every entry says why it is needed, when it is needed, and its timeline.
