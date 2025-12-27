const Expense = require('../models/Expense');
const Group = require('../models/Group');
const Balance = require('../models/Balance');

exports.addExpense = async (req, res) => {
  try {
    const { description, amount, paidBy, groupId, splitType, splits } = req.body;

    const group = await Group.findById(groupId).populate('members');
    if (!group) return res.status(404).json({ error: 'Group not found' });

    let expenseSplits = [];

    if (splitType === 'equal') {
      const members = group.members.filter(m => m._id.toString() !== paidBy);
      const splitAmount = amount / members.length;
      expenseSplits = members.map(member => ({ user: member._id, amount: splitAmount }));
    } else if (splitType === 'exact') {
      // Assume splits is array of {userId, amount}
      expenseSplits = splits.map(s => ({ user: s.userId, amount: s.amount }));
    } else if (splitType === 'percentage') {
      // Assume splits is array of {userId, percentage}
      expenseSplits = splits.map(s => ({ user: s.userId, amount: (s.percentage / 100) * amount }));
    } else {
      return res.status(400).json({ error: 'Invalid split type' });
    }

    const expense = new Expense({
      description,
      amount,
      paidBy,
      group: groupId,
      splits: expenseSplits,
    });

    await expense.save();

    // Update balances
    for (const split of expenseSplits) {
      if (split.user.toString() === paidBy) continue; // PaidBy doesn't owe himself
      await updateBalance(split.user, paidBy, split.amount);
    }

    group.expenses.push(expense._id);
    await group.save();

    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

async function updateBalance(fromUser, toUser, amount) {
  // Find existing balance
  let balance = await Balance.findOne({ fromUser, toUser });
  if (balance) {
    balance.amount += amount;
    await balance.save();
  } else {
    balance = new Balance({ fromUser, toUser, amount });
    await balance.save();
  }
}

exports.getExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id).populate('paidBy').populate('splits.user');
    if (!expense) return res.status(404).json({ error: 'Expense not found' });
    res.json(expense);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};