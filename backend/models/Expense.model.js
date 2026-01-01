const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  day_of_month: Number,
  transactions_so_far: Number,
  avg_daily_spend: Number,
  budget: Number,
  spend_so_far: Number,
  category_variance: Number,

  // Labels (filled later)
  monthly_total: Number,  // Linear Regression y
  overspend: Number,      // Logistic Regression y (0 or 1)

  created_at: {
    type: Date,
    default: Date.now
  }
});

const Expense = mongoose.model("Expense", ExpenseSchema);

module.exports = Expense;