# 🏹 Project Theron - THRN Token

![Theron Logo](https://img.shields.io/badge/THRN-The%20Strategic%20Hunter-blue?style=for-the-badge)
![Solidity](https://img.shields.io/badge/Solidity-0.8.20-363636?style=flat-square&logo=solidity)
![Hardhat](https://img.shields.io/badge/Hardhat-2.19.0-yellow?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**Theron (THRN)** - *The Strategic Hunter*

Cryptocurrency token yang merepresentasikan trader yang strategis dalam berburu peluang di pasar crypto.

## 📋 Token Specifications

| Property | Value |
|----------|-------|
| **Token Name** | Theron |
| **Symbol** | THRN |
| **Total Supply** | 10,000,000 THRN |
| **Decimals** | 18 |
| **Standard** | ERC20 |
| **Network** | Polygon (Mumbai Testnet / Mainnet) |
| **Contract Type** | Burnable, Pausable, Ownable |

## 🎯 Philosophy

**"The Strategic Hunter"**

Theron melambangkan trader yang cerdas dan strategis dalam berburu peluang di dunia cryptocurrency. Seperti pemburu yang terampil, pemegang THRN adalah mereka yang:
- 🎯 Strategis dalam mengambil keputusan
- 🔍 Jeli melihat peluang
- ⚡ Cepat dalam bertindak
- 🛡️ Bijak dalam mengelola risiko

## ✨ Features

- ✅ **ERC20 Standard** - Compatible dengan semua wallet dan exchange
- 🔥 **Burnable** - Token dapat dibakar untuk mengurangi supply
- ⏸️ **Pausable** - Emergency pause untuk keamanan
- 👑 **Ownable** - Kontrol akses untuk owner
- 🔒 **Secure** - Menggunakan OpenZeppelin contracts (battle-tested)
- 💰 **Fixed Supply** - Total supply tetap 10 juta token

## 🚀 Quick Start

### Prerequisites

- Node.js v16 atau lebih baru
- npm atau yarn
- MetaMask wallet
- Test MATIC dari faucet (untuk testnet)

### Installation

```bash
# Clone atau download project
cd Project-Theron

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env dan isi dengan private key Anda
# PENTING: Jangan gunakan wallet utama, buat wallet baru untuk testing!
```

### Configuration

Edit file `.env`:

```env
PRIVATE_KEY=your_metamask_private_key_here
POLYGONSCAN_API_KEY=your_polygonscan_api_key_here
```

**Cara mendapatkan Private Key dari MetaMask:**
1. Buka MetaMask
2. Klik menu (3 titik) → Account Details
3. Klik "Export Private Key"
4. Masukkan password MetaMask
5. Copy private key (JANGAN BAGIKAN KE SIAPAPUN!)

**Cara mendapatkan PolygonScan API Key (gratis):**
1. Kunjungi https://polygonscan.com/
2. Sign up / Login
3. Pergi ke API-KEYs section
4. Create new API key

## 🛠️ Development

### Compile Contract

```bash
npm run compile
```

### Run Tests

```bash
npm test
```

Expected output: All tests should pass ✅

### Deploy to Local Network

```bash
# Terminal 1: Start local Hardhat node
npx hardhat node

# Terminal 2: Deploy
npm run deploy:localhost
```

## 🌐 Deployment

### 1️⃣ Deploy to Polygon Mumbai Testnet (FREE)

**Step 1: Get Test MATIC**
- Kunjungi: https://faucet.polygon.technology/
- Pilih "Mumbai"
- Paste address wallet Anda
- Klik "Submit" - Anda akan dapat 0.5 test MATIC

**Step 2: Add Mumbai Network to MetaMask**
- Network Name: `Polygon Mumbai`
- RPC URL: `https://rpc-mumbai.maticvigil.com`
- Chain ID: `80001`
- Currency Symbol: `MATIC`
- Block Explorer: `https://mumbai.polygonscan.com`

**Step 3: Deploy**
```bash
npm run deploy:mumbai
```

**Step 4: Verify Contract**
```bash
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>
```

### 2️⃣ Deploy to Polygon Mainnet (Low Cost ~$0.01-$1)

**Step 1: Get Real MATIC**
- Beli MATIC di exchange (Binance, Coinbase, dll)
- Withdraw ke wallet MetaMask Anda
- Minimal 1-2 MATIC untuk gas fee

**Step 2: Add Polygon Mainnet to MetaMask**
- Network Name: `Polygon Mainnet`
- RPC URL: `https://polygon-rpc.com`
- Chain ID: `137`
- Currency Symbol: `MATIC`
- Block Explorer: `https://polygonscan.com`

**Step 3: Deploy**
```bash
npm run deploy:polygon
```

**Step 4: Verify Contract**
```bash
npx hardhat verify --network polygon <CONTRACT_ADDRESS>
```

## 📱 Add Token to MetaMask

Setelah deployment:

1. Buka MetaMask
2. Klik "Import Tokens"
3. Pilih "Custom Token"
4. Masukkan:
   - Token Contract Address: `<CONTRACT_ADDRESS dari deployment>`
   - Token Symbol: `THRN`
   - Token Decimal: `18`
5. Klik "Add Custom Token"

Token THRN Anda sekarang muncul di MetaMask! 🎉

## 💱 Listing on DEX

Untuk trading THRN di decentralized exchange, lihat panduan lengkap di:
- [DEX_LISTING_GUIDE.md](./DEX_LISTING_GUIDE.md)

Platform yang direkomendasikan:
- **QuickSwap** (Polygon) - https://quickswap.exchange/
- **Uniswap** (jika deploy ke Ethereum)
- **PancakeSwap** (jika deploy ke BSC)

## 📚 Documentation

- [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Panduan deployment lengkap
- [DEX Listing Guide](./DEX_LISTING_GUIDE.md) - Cara listing di exchange
- [Smart Contract](./contracts/TheronToken.sol) - Source code contract

## 🔒 Security

- ✅ Menggunakan OpenZeppelin contracts (audited & battle-tested)
- ✅ No hidden minting functions
- ✅ Fixed supply (tidak bisa ditambah)
- ✅ Pausable untuk emergency situations
- ✅ Owner-only administrative functions

**Security Best Practices:**
- Jangan share private key Anda
- Gunakan wallet terpisah untuk testing
- Verify contract di PolygonScan setelah deployment
- Test di testnet sebelum deploy ke mainnet

## 💰 Cost Estimation

| Action | Network | Cost |
|--------|---------|------|
| Deploy Contract | Mumbai Testnet | **FREE** |
| Deploy Contract | Polygon Mainnet | ~$0.01 - $1 |
| Verify Contract | Any | **FREE** |
| Token Transfer | Mumbai Testnet | **FREE** |
| Token Transfer | Polygon Mainnet | ~$0.001 - $0.01 |
| Add Liquidity (DEX) | Polygon Mainnet | ~$50 - $200 |

## 🧪 Testing

Project ini dilengkapi dengan comprehensive test suite:

```bash
npm test
```

Test coverage:
- ✅ Deployment & initialization
- ✅ Token transfers
- ✅ Allowances & delegated transfers
- ✅ Token burning
- ✅ Pause/unpause functionality
- ✅ Ownership management

## 📖 Learn More

- [Hardhat Documentation](https://hardhat.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts)
- [Polygon Documentation](https://docs.polygon.technology/)
- [ERC20 Standard](https://eips.ethereum.org/EIPS/eip-20)

## 🤝 Contributing

Project ini dibuat untuk pembelajaran. Feel free to:
- Fork repository
- Modify untuk kebutuhan Anda
- Share dengan komunitas

## 📄 License

MIT License - lihat [LICENSE](./LICENSE) file

## 🎓 Educational Purpose

Project ini dibuat untuk tujuan pembelajaran Web3 development. Pastikan Anda memahami:
- Cara kerja smart contracts
- Risiko dalam cryptocurrency
- Best practices dalam blockchain development

## 📞 Support

Jika ada pertanyaan atau issue:
1. Check documentation terlebih dahulu
2. Test di testnet sebelum mainnet
3. Verify contract di PolygonScan

---

**🏹 Theron - The Strategic Hunter**

*Hunt wisely, trade strategically* 🎯
