// controllers/walletController.js
import User from "../models/User.js";

// Add Money
export const addMoney = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const user = await User.findById(req.user);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.balance += amount;
    user.transactions.push({
      type: "credit",
      amount,
      description: "Money added"
    });
    await user.save();

    res.json({ message: "Money added", balance: user.balance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Send Money
export const sendMoney = async (req, res) => {
  try {
    const { email, amount } = req.body;
    if (!email || !amount || amount <= 0) {
      return res.status(400).json({ message: "Invalid request" });
    }

    const sender = await User.findById(req.user);
    const receiver = await User.findOne({ email });

    if (!receiver) return res.status(404).json({ message: "Receiver not found" });
    if (sender.balance < amount) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    sender.balance -= amount;
    sender.transactions.push({
      type: "debit",
      amount,
      description: `Sent to ${receiver.email}`
    });

    receiver.balance += amount;
    receiver.transactions.push({
      type: "credit",
      amount,
      description: `Received from ${sender.email}`
    });

    await sender.save();
    await receiver.save();

    res.json({ message: "Money sent successfully", balance: sender.balance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Transaction History
export const getHistory = async (req, res) => {
  try {
    const user = await User.findById(req.user);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
