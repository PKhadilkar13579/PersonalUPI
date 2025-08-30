import React, { useState } from "react";
import axios from "axios";

const SendMoney = () => {
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/transactions/send", 
        { receiver, amount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message);
      setReceiver("");
      setAmount("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Transaction failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Send Money</h2>
      <form onSubmit={handleSend} className="space-y-4">
        <input
          type="text"
          placeholder="Receiver's Email"
          value={receiver}
          onChange={(e) => setReceiver(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded"
        />
        <button
          type="submit"
          className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-700"
        >
          Send
        </button>
      </form>
      {message && <p className="mt-4 text-center text-lg">{message}</p>}
    </div>
  );
};

export default SendMoney;
