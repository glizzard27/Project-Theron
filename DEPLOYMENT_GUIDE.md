# 📘 Deployment Guide - Project Theron

Panduan lengkap untuk deploy THRN token ke testnet dan mainnet.

## 📋 Table of Contents

1. [Persiapan Awal](#persiapan-awal)
2. [Setup MetaMask](#setup-metamask)
3. [Deploy ke Testnet (GRATIS)](#deploy-ke-testnet)
4. [Deploy ke Mainnet](#deploy-ke-mainnet)
5. [Verifikasi Contract](#verifikasi-contract)
6. [Troubleshooting](#troubleshooting)

---

## 🔧 Persiapan Awal

### 1. Install Dependencies

```bash
cd Project-Theron
npm install
```

### 2. Setup Environment Variables

```bash
# Copy template
cp .env.example .env
```

Edit file `.env`:

```env
PRIVATE_KEY=your_private_key_here
POLYGONSCAN_API_KEY=your_api_key_here
```

### 3. Compile Contract

```bash
npm run compile
```

Output yang diharapkan:
```
Compiled 1 Solidity file successfully
```

### 4. Run Tests (Optional tapi Recommended)

```bash
npm test
```

Semua test harus PASS ✅

---

## 🦊 Setup MetaMask

### Install MetaMask

1. Download dari: https://metamask.io/
2. Install extension di browser
3. Create new wallet atau import existing
4. **PENTING:** Backup seed phrase Anda!

### Buat Wallet Baru untuk Testing

**⚠️ SANGAT DISARANKAN:**
- Jangan gunakan wallet utama untuk testing
- Buat wallet baru khusus untuk development
- Ini untuk keamanan dana Anda

Cara membuat wallet baru:
1. Klik icon MetaMask
2. Klik icon account (atas kanan)
3. Klik "Create Account"
4. Beri nama: "Testing Wallet" atau "Dev Wallet"

### Export Private Key

1. Buka MetaMask
2. Klik menu (3 titik) → Account Details
3. Klik "Export Private Key"
4. Masukkan password MetaMask
5. Copy private key
6. Paste ke file `.env`

**🔒 SECURITY WARNING:**
- JANGAN SHARE private key ke siapapun
- JANGAN commit file `.env` ke git
- JANGAN screenshot private key
- Gunakan wallet testing, bukan wallet utama

---

## 🧪 Deploy ke Testnet (GRATIS)

### Step 1: Add Polygon Mumbai Network

**Cara 1: Manual**

Buka MetaMask → Settings → Networks → Add Network

| Field | Value |
|-------|-------|
| Network Name | Polygon Mumbai |
| RPC URL | https://rpc-mumbai.maticvigil.com |
| Chain ID | 80001 |
| Currency Symbol | MATIC |
| Block Explorer | https://mumbai.polygonscan.com |

**Cara 2: Otomatis**

Kunjungi: https://chainlist.org/
- Search "Mumbai"
- Klik "Add to MetaMask"

### Step 2: Get Test MATIC (Faucet)

Anda butuh test MATIC untuk gas fee (GRATIS):

**Faucet Options:**

1. **Polygon Faucet** (Recommended)
   - URL: https://faucet.polygon.technology/
   - Pilih "Mumbai"
   - Paste wallet address
   - Dapat: 0.5 test MATIC

2. **Alchemy Faucet**
   - URL: https://mumbaifaucet.com/
   - Login dengan Alchemy account (gratis)
   - Dapat: 0.5 test MATIC

3. **QuickNode Faucet**
   - URL: https://faucet.quicknode.com/polygon/mumbai
   - Dapat: 0.1 test MATIC

**Cek Balance:**
```bash
# Pastikan Anda punya test MATIC
# Buka MetaMask dan lihat balance
```

### Step 3: Deploy Contract

```bash
npm run deploy:mumbai
```

**Expected Output:**

```
🚀 Starting deployment of Theron Token (THRN)...

📡 Deploying to network: mumbai
⛓️  Chain ID: 80001

👤 Deploying with account: 0x...
💰 Account balance: 0.5 Test MATIC

📝 Deploying TheronToken contract...

✅ Deployment successful!

═══════════════════════════════════════════════════════
📋 CONTRACT DETAILS:
═══════════════════════════════════════════════════════
Contract Address: 0x...
Token Name: Theron
Token Symbol: THRN
Total Supply: 10,000,000 THRN
Decimals: 18
Owner: 0x...
═══════════════════════════════════════════════════════

🔗 View on PolygonScan:
   https://mumbai.polygonscan.com/address/0x...

✅ To verify contract, run:
   npx hardhat verify --network mumbai 0x...
```

**SIMPAN CONTRACT ADDRESS!** Anda akan membutuhkannya.

### Step 4: Verify Contract di PolygonScan

```bash
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>
```

Ganti `<CONTRACT_ADDRESS>` dengan address dari step sebelumnya.

**Expected Output:**
```
Successfully verified contract TheronToken on Etherscan.
https://mumbai.polygonscan.com/address/0x...#code
```

### Step 5: Import Token ke MetaMask

1. Buka MetaMask
2. Pastikan network = "Polygon Mumbai"
3. Klik "Import Tokens"
4. Pilih "Custom Token"
5. Masukkan:
   - Token Contract Address: `<CONTRACT_ADDRESS>`
   - Token Symbol: `THRN` (auto-fill)
   - Token Decimal: `18` (auto-fill)
6. Klik "Add Custom Token"
7. Klik "Import Tokens"

**🎉 SUCCESS!** Anda sekarang punya 10,000,000 THRN di wallet!

### Step 6: Test Transfer

Test kirim token ke address lain:

1. Buka MetaMask
2. Pilih token THRN
3. Klik "Send"
4. Masukkan address tujuan (bisa wallet lain atau teman)
5. Masukkan amount (contoh: 100 THRN)
6. Klik "Next" → "Confirm"

Cek di PolygonScan:
```
https://mumbai.polygonscan.com/address/<YOUR_ADDRESS>
```

---

## 💎 Deploy ke Mainnet

**⚠️ PERHATIAN:**
- Ini menggunakan REAL MATIC (ada biaya)
- Pastikan Anda sudah test di testnet
- Double-check semua konfigurasi
- Biaya estimasi: $0.01 - $1 USD

### Step 1: Add Polygon Mainnet Network

**Cara 1: Manual**

Buka MetaMask → Settings → Networks → Add Network

| Field | Value |
|-------|-------|
| Network Name | Polygon Mainnet |
| RPC URL | https://polygon-rpc.com |
| Chain ID | 137 |
| Currency Symbol | MATIC |
| Block Explorer | https://polygonscan.com |

**Cara 2: Otomatis**

Kunjungi: https://chainlist.org/
- Search "Polygon"
- Klik "Add to MetaMask"

### Step 2: Get Real MATIC

**Cara Beli MATIC:**

1. **Binance** (Recommended untuk Indonesia)
   - Beli MATIC di Binance
   - Withdraw ke MetaMask
   - Network: Polygon
   - Minimal: 1-2 MATIC

2. **Coinbase**
   - Beli MATIC
   - Send ke MetaMask address

3. **Bridge dari Ethereum**
   - Jika punya ETH, bridge ke Polygon
   - URL: https://wallet.polygon.technology/

**Estimasi Kebutuhan:**
- Deploy contract: ~0.01-0.05 MATIC
- Verify contract: GRATIS
- Transfer token: ~0.001 MATIC per transfer
- **Recommended:** Punya 1-2 MATIC untuk safety

### Step 3: Deploy Contract

```bash
npm run deploy:polygon
```

**⚠️ FINAL CHECK sebelum deploy:**
- [ ] Sudah test di Mumbai testnet?
- [ ] Punya cukup MATIC untuk gas?
- [ ] Private key sudah benar?
- [ ] Sudah backup contract code?

**Expected Output:**

```
🚀 Starting deployment of Theron Token (THRN)...

📡 Deploying to network: polygon
⛓️  Chain ID: 137

👤 Deploying with account: 0x...
💰 Account balance: 1.5 MATIC

📝 Deploying TheronToken contract...

✅ Deployment successful!

═══════════════════════════════════════════════════════
📋 CONTRACT DETAILS:
═══════════════════════════════════════════════════════
Contract Address: 0x...
Token Name: Theron
Token Symbol: THRN
Total Supply: 10,000,000 THRN
Decimals: 18
Owner: 0x...
═══════════════════════════════════════════════════════

🔗 View on PolygonScan:
   https://polygonscan.com/address/0x...

🎯 Next steps:
   1. Verify contract on PolygonScan
   2. Add liquidity on QuickSwap
   3. Create trading pair (THRN/MATIC)
```

### Step 4: Verify Contract

```bash
npx hardhat verify --network polygon <CONTRACT_ADDRESS>
```

### Step 5: Import to MetaMask

Same steps seperti testnet, tapi pastikan network = "Polygon Mainnet"

---

## ✅ Verifikasi Contract

### Mengapa Perlu Verify?

- ✅ Transparansi - orang bisa lihat source code
- ✅ Trust - membuktikan contract aman
- ✅ Interaksi - orang bisa interact langsung di PolygonScan
- ✅ Listing - requirement untuk listing di DEX

### Cara Verify

```bash
# Testnet
npx hardhat verify --network mumbai <CONTRACT_ADDRESS>

# Mainnet
npx hardhat verify --network polygon <CONTRACT_ADDRESS>
```

### Jika Verify Gagal

**Error: "Already Verified"**
- Contract sudah verified, tidak perlu verify lagi

**Error: "Invalid API Key"**
- Cek POLYGONSCAN_API_KEY di file `.env`
- Dapatkan API key baru di https://polygonscan.com/apis

**Error: "Contract source code already verified"**
- Success! Contract sudah verified sebelumnya

### Manual Verification

Jika automatic verification gagal:

1. Buka PolygonScan
2. Pergi ke contract address
3. Klik tab "Contract"
4. Klik "Verify and Publish"
5. Pilih:
   - Compiler: v0.8.20
   - License: MIT
6. Copy-paste source code dari `contracts/TheronToken.sol`
7. Submit

---

## 🔍 Troubleshooting

### Problem: "Insufficient funds"

**Solution:**
- Cek balance MATIC di wallet
- Untuk testnet: get more dari faucet
- Untuk mainnet: beli more MATIC

### Problem: "Nonce too high"

**Solution:**
```bash
# Reset account di MetaMask
# Settings → Advanced → Reset Account
```

### Problem: "Network error"

**Solution:**
- Cek koneksi internet
- Ganti RPC URL di hardhat.config.js
- Alternative RPC:
  - Mumbai: https://matic-mumbai.chainstacklabs.com
  - Polygon: https://rpc-mainnet.maticvigil.com

### Problem: "Contract deployment failed"

**Solution:**
- Cek error message detail
- Pastikan contract compile tanpa error
- Cek gas price tidak terlalu rendah
- Try deploy lagi

### Problem: "Cannot find module"

**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Problem: "Private key error"

**Solution:**
- Pastikan private key di `.env` tidak ada spasi
- Pastikan tidak ada prefix "0x"
- Format: `PRIVATE_KEY=abc123...` (64 karakter hex)

---

## 📊 Gas Fee Estimation

### Testnet (Mumbai) - GRATIS
- Deploy: FREE (test MATIC)
- Transfer: FREE
- Verify: FREE

### Mainnet (Polygon)

| Action | Gas (MATIC) | USD (approx) |
|--------|-------------|--------------|
| Deploy Contract | 0.01 - 0.05 | $0.01 - $0.05 |
| Transfer Token | 0.0001 - 0.001 | $0.0001 - $0.001 |
| Approve | 0.0001 - 0.001 | $0.0001 - $0.001 |
| Burn Token | 0.0001 - 0.001 | $0.0001 - $0.001 |

*Harga berdasarkan MATIC = $1 USD*

---

## 🎯 Next Steps

Setelah deployment sukses:

1. ✅ Verify contract di PolygonScan
2. ✅ Import token ke MetaMask
3. ✅ Test transfer ke address lain
4. 📱 Share contract address dengan komunitas
5. 💱 List di DEX - lihat [DEX_LISTING_GUIDE.md](./DEX_LISTING_GUIDE.md)

---

## 📞 Support Resources

- Hardhat Docs: https://hardhat.org/docs
- Polygon Docs: https://docs.polygon.technology/
- MetaMask Help: https://metamask.io/support/
- PolygonScan: https://polygonscan.com/

---

**🏹 Happy Deploying!**

*The Strategic Hunter awaits* 🎯
