// const mongoose = require("mongoose");

// const BankStatementSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   originalFileName: String,
//   fileType: String,
//   uploadedAt: { type: Date, default: Date.now },
//   transactions: [
//     {
//       date: String,
//       description: String,
//       refNo: String,
//       debit: Number,
//       credit: Number,
//       balance: Number
//     }
//   ]
// });

// module.exports = mongoose.model("BankStatement", BankStatementSchema);

const mongoose = require("mongoose");

const BankStatementSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  originalFileName: String,
  fileType: String,
  uploadedAt: { type: Date, default: Date.now },
  transactions: [
    {
      txnDate: { type: Date, required: true },  // Txn Date
      valueDate: { type: Date },  // Value Date (optional)
      description: { type: String, required: true },  // Description
      refNo: { type: String },  // Reference Number
      chequeNo: { type: String },  // Separate cheque number field
      debit: { type: mongoose.Types.Decimal128, default: 0 },  // Debit amount
      credit: { type: mongoose.Types.Decimal128, default: 0 },  // Credit amount
      balance: { type: mongoose.Types.Decimal128, required: true },  // Balance amount
      edited: { type: Boolean, default: false },  // Track if transaction was modified
    }
  ],
  formulasApplied: { type: Boolean, default: false }, // Whether bulk calculations were applied
  lastModified: { type: Date, default: Date.now } // Track last edit time
});

module.exports = mongoose.model("BankStatement", BankStatementSchema);
