const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const mongoose = require('mongoose');

async function listTransactions(req, res) {
  const txs = await Transaction.find().sort({ createdAt: -1 }).populate('fromAccountId toAccountId');
  res.json(txs);
}

async function createTransaction(req, res) {
  const { fromAccountId, toAccountId, amount, type } = req.body;
  if (!amount || amount <= 0) return res.status(400).json({ error: 'amount must be > 0' });
  if (!type) return res.status(400).json({ error: 'type is required' });

  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const from = fromAccountId ? await Account.findById(fromAccountId).session(session) : null;
    const to = toAccountId ? await Account.findById(toAccountId).session(session) : null;

    if (type === 'transfer') {
      if (!from || !to) throw new Error('fromAccountId and toAccountId are required for transfer');
      if (from.id === to.id) throw new Error('cannot transfer to same account');
      if (from.balance < amount) throw new Error('insufficient funds');
      from.balance -= amount;
      to.balance += amount;
      await from.save({ session });
      await to.save({ session });
    } else if (type === 'withdraw') {
      if (!from) throw new Error('fromAccountId is required for withdraw');
      if (from.balance < amount) throw new Error('insufficient funds');
      from.balance -= amount;
      await from.save({ session });
    } else if (type === 'deposit') {
      if (!to) throw new Error('toAccountId is required for deposit');
      to.balance += amount;
      await to.save({ session });
    } else {
      throw new Error('unknown transaction type');
    }

    const tx = new Transaction({ fromAccountId, toAccountId, amount, type });
    await tx.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(201).json(tx);
  } catch (err) {
    try { await session.abortTransaction(); } catch (e) {}
    session.endSession();
    res.status(400).json({ error: err.message });
  }
}

module.exports = { listTransactions, createTransaction };
