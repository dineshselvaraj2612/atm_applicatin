const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

require('dns').setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected'))
  .catch(err => console.log('Mongo Error:', err));

// ---- Account Schema ----
const accountSchema = new mongoose.Schema({
  accountNumber: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  balance: { type: Number, default: 0 }
});

const Account = mongoose.model('Account', accountSchema);

// ---- Create a new account ----
app.post('/account', async (req, res) => {
  try {
    const { accountNumber, name, initialBalance } = req.body;
    if (!accountNumber || !name) {
      return res.status(400).json({ error: 'accountNumber and name are required' });
    }
    const account = new Account({
      accountNumber,
      name,
      balance: initialBalance || 0
    });
    await account.save();
    res.status(201).json(account);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ---- Check balance ----
app.get('/balance/:accountNumber', async (req, res) => {
  try {
    const account = await Account.findOne({ accountNumber: req.params.accountNumber });
    if (!account) return res.status(404).json({ error: 'Account not found' });
    res.json({ accountNumber: account.accountNumber, balance: account.balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---- Deposit money ----
app.post('/deposit', async (req, res) => {
  try {
    const { accountNumber, amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Amount must be greater than 0' });
    }
    const account = await Account.findOne({ accountNumber });
    if (!account) return res.status(404).json({ error: 'Account not found' });

    account.balance += amount;
    await account.save();
    res.json({ message: 'Deposit successful', balance: account.balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---- Withdraw money ----
app.post('/withdraw', async (req, res) => {
  try {
    const { accountNumber, amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Amount must be greater than 0' });
    }
    const account = await Account.findOne({ accountNumber });
    if (!account) return res.status(404).json({ error: 'Account not found' });

    if (account.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    account.balance -= amount;
    await account.save();
    res.json({ message: 'Withdrawal successful', balance: account.balance });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});