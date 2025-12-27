const Balance = require('../models/Balance');

exports.getUserBalances = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Balances where user owes others
    const owes = await Balance.find({ fromUser: userId }).populate('toUser', 'name');

    // Balances where others owe user
    const owed = await Balance.find({ toUser: userId }).populate('fromUser', 'name');

    res.json({ owes, owed });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// For settlement, perhaps a function to settle between two users
exports.settleBalance = async (req, res) => {
  try {
    const { fromUser, toUser, amount } = req.body;

    const balance = await Balance.findOne({ fromUser, toUser });
    if (!balance) return res.status(404).json({ error: 'No balance found' });

    if (balance.amount <= amount) {
      await Balance.deleteOne({ _id: balance._id });
    } else {
      balance.amount -= amount;
      await balance.save();
    }

    res.json({ message: 'Balance settled' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};