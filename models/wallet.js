import mongoose from 'mongoose';

const walletSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  balance: {
    type: Number,
    default: 0,
  },
  upiId: {
    type: String,
    unique: true,
    required: true,
  }
}, { timestamps: true });

const Wallet = mongoose.model('Wallet', walletSchema);
export default Wallet;
