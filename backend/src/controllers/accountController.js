const Account = require('../models/Account');

async function listAccounts(req, res) {
  const accounts = await Account.find().sort({ createdAt: -1 });
  res.json(accounts);
}

async function createAccount(req, res) {
  const { name, balance } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const acct = new Account({ name, balance: balance || 0 });
  await acct.save();
  res.status(201).json(acct);
}

async function getAccount(req, res) {
  const { id } = req.params;
  const acct = await Account.findById(id);
  if (!acct) return res.status(404).json({ error: 'Account not found' });
  res.json(acct);
}

module.exports = { listAccounts, createAccount, getAccount };
