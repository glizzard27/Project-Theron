# 🚀 Quick Start Guide - Polygon Amoy Testnet

## ✅ Yang Sudah Selesai:
- [x] Project structure created
- [x] Smart contract compiled
- [x] Tests passed (20/20)
- [x] Dev wallet created di MetaMask
- [x] Private key setup di .env
- [x] **Updated ke Amoy testnet** (Mumbai deprecated)

---

## 📍 Step 1: Add Polygon Amoy Network ke MetaMask

**Polygon telah mengganti Mumbai dengan Amoy sebagai testnet resmi.**

### Cara Manual:

1. Buka **MetaMask**
2. Klik **dropdown network** (atas tengah)
3. Klik **"Add Network"** atau **"Add network manually"**
4. Isi dengan data berikut:

```
Network Name: Polygon Amoy Testnet
RPC URL: https://rpc-amoy.polygon.technology
Chain ID: 80002
Currency Symbol: MATIC
Block Explorer: https://amoy.polygonscan.com
```

5. Klik **"Save"**
6. **Switch** ke network "Polygon Amoy Testnet"

### Cara Otomatis (Chainlist):

1. Buka: https://chainlist.org/
2. Centang **"Include Testnets"**
3. Search: **"Amoy"**
4. Klik **"Connect Wallet"** di Polygon Amoy
5. Klik **"Add to MetaMask"**
6. Approve di MetaMask

---

## 💰 Step 2: Get Test MATIC (GRATIS!)

### Faucet untuk Amoy Testnet:

**Option 1: Polygon Faucet (Recommended)**
- URL: https://faucet.polygon.technology/
- Pilih network: **Polygon Amoy**
- Paste address wallet Anda (Dev Wallet)
- Klik "Submit"
- Dapat: **0.5 test MATIC** (gratis!)

**Option 2: Alchemy Faucet**
- URL: https://www.alchemy.com/faucets/polygon-amoy
- Login dengan email (gratis)
- Paste address wallet
- Dapat: 0.5 test MATIC

**Option 3: QuickNode Faucet**
- URL: https://faucet.quicknode.com/polygon/amoy
- Paste address
- Dapat: 0.1 test MATIC

---

## ✅ Step 3: Verifikasi Setup

Setelah mendapat test MATIC, cek di MetaMask:

1. **Switch network** ke "Polygon Amoy Testnet"
2. **Pastikan balance** menunjukkan ~0.5 MATIC
3. **Address** harus sama dengan yang di file .env

---

## 🚀 Step 4: Deploy ke Amoy Testnet

Setelah punya test MATIC, jalankan command ini:

```bash
npm run deploy:amoy
```

**Expected Output:**
```
🚀 Starting deployment of Theron Token (THRN)...
📡 Deploying to network: amoy
⛓️  Chain ID: 80002
👤 Deploying with account: 0x...
💰 Account balance: 0.5 Test MATIC

✅ Deployment successful!
Contract Address: 0x...
```

---

## 🔍 Step 5: Verify Contract

Setelah deployment sukses:

```bash
npx hardhat verify --network amoy <CONTRACT_ADDRESS>
```

Ganti `<CONTRACT_ADDRESS>` dengan address dari deployment.

---

## 📱 Step 6: Import Token ke MetaMask

1. Buka MetaMask
2. Pastikan network = "Polygon Amoy Testnet"
3. Klik "Import Tokens"
4. Paste contract address
5. Symbol: THRN (auto-fill)
6. Decimals: 18 (auto-fill)
7. Klik "Add Custom Token"

**🎉 Done!** Anda sekarang punya 10,000,000 THRN di wallet!

---

## 🔗 Important Links

- **Amoy Faucet:** https://faucet.polygon.technology/
- **Amoy Explorer:** https://amoy.polygonscan.com/
- **Chainlist:** https://chainlist.org/
- **MetaMask:** https://metamask.io/

---

## ❓ Troubleshooting

**Q: Tidak dapat test MATIC dari faucet?**
- Coba faucet lain (Alchemy atau QuickNode)
- Pastikan address benar
- Tunggu 24 jam jika sudah pernah request

**Q: Error saat deploy?**
- Cek balance MATIC di wallet
- Pastikan network = Amoy di MetaMask
- Cek private key di file .env

**Q: Contract verification gagal?**
- Get API key dari https://polygonscan.com/apis
- Paste ke file .env: `POLYGONSCAN_API_KEY=...`
- Coba verify lagi

---

**🏹 Ready to Deploy!**

Ikuti steps di atas, dan beri tahu saya jika ada masalah! 🚀
