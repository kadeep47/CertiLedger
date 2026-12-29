# CertiLedger

## Introduction

This project includes smart contract variations for managing and verifying digital certificates on Ethereum. Each contract explores a different design, from basic storage to IPFS integration, PDF storage, access control, role-based access, and multi-signature approval.

> **Note:** The historical deployment links below point to the Goerli testnet, which has been shut down ✅ (checked 2026-12-29). Use a local chain (e.g. Ganache) or a current testnet such as Sepolia for new deployments.

## Smart Contract Variations

### 1. Simple Storage (`contracts/Certification.sol`)

- **Description:** Basic smart contract to store and retrieve certificates in a standard format.
- **Historical link (Goerli, retired):** [Simple Storage Contract](https://goerli.etherscan.io/address/0xa3812d892193dd251c78f4ab017df7a2f5cfd1f9)

### 2. IPFS Integration (`contracts/v2_ipfs.sol`)

- **Description:** Smart contract integrating IPFS links for certificate storage.
- **Historical link (Goerli, retired):** [IPFS Integration Contract](https://goerli.etherscan.io/address/0x9b1ece76339ed92b255cf83cb277e2ab8567bdf2)

### 3. Access Control (`contracts/v3_lock.sol`)

- **Description:** Smart contract implementing lock/unlock access control for digital certificates.
- **Historical link (Goerli, retired):** [Access Control Contract](https://goerli.etherscan.io/address/0xecf43337515ef91bfd8739ea474b8a66146c12f0)

### 4. PDF Direct Storage (`contracts/v4_pdf.sol`)

- **Description:** Smart contract directly storing large certificate payloads (e.g. encoded PDFs) on-chain.
- **Historical link (Goerli, retired):** [PDF Direct Storage Contract](https://goerli.etherscan.io/address/0x9b1ece76339ed92b255cf83cb277e2ab8567bdf2#writeContract)

### 5. Role-Based Access (`contracts/v5_RBA.sol`)

- **Description:** Smart contract with roles (`owner`, `adminRole`, `verifierRole`) and per-certificate unlocker control over IPFS-backed certificates.
- **Historical link (Goerli, retired):** [Role-Based Access Contract](https://goerli.etherscan.io/address/0x3c90aed5a35628675067962e67de5ff1b1ed050e#code)

### 6. Multi-Signature Approval (`contracts/Mutisignature.sol`)

- **Description:** Draft smart contract modeling wallet records for mutual institute/student certificate approval.
- **Status:** Not deployed.

### 7. Additional Reference Contract (`contracts/legitdocs.sol`)

- **Description:** Reference `POI` contract storing document root hashes, issuer public keys, timestamps, and invalidation records.

## Setup and Deployment

1. Clone the repository: `git clone https://github.com/kadeep47/CertiLedger.git`
2. Copy `.env.example` to `.env` and fill in local chain or testnet values (never commit `.env`).
3. Install dependencies: `npm ci` (⚠️ legacy Solidity `0.4.x` / Truffle dependencies in `package.json` target older Node versions).
4. Start a local chain: `npm run ganache`
5. Deploy locally: `npm run contract-deploy`

> **Caveats:**
> - `contracts/` mixes Solidity `^0.4.x` and `^0.8.2` pragmas and defines multiple contracts named `Certification`. Compile individual variants with matching compiler versions until the toolchain is unified.
> - `package.json` contains legacy scripts (`start`, `deploy`, `heroku-postbuild`, `test`) that reference `server.js`, `client/`, `test/`, and the retired `rinkeby` network, which are not present/active in this repository.

## Contributing

Feel free to open an issue or pull request with questions, bug fixes, or suggestions for improving the smart contracts.
