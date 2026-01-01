const Expense = require('../models/Expense.model');
const axios = require('../utils/axios');

async function predictExpense(req, res) {
    const {day_of_month, transactions_so_far, avg_daily_spend, budget, spend_so_far, category_variance} = req.body;

    try {
        const monthlyResponse = await axios.post('/predict-expense', {
            day_of_month,
            transactions_so_far,
            avg_daily_spend,
            spend_so_far
        });

        const riskResponse = await axios.post('/predict-risk', {
            budget,
            spend_so_far,
            avg_daily_spend,
            category_variance
        });

    
        const monthly_total = monthlyResponse.data.predicted_monthly_spend;
        const overspend = riskResponse.data.overspend_probability >= 0.5 ? 1 : 0;

        const expense = new Expense({
            day_of_month: day_of_month,
            transactions_so_far: transactions_so_far,
            avg_daily_spend: avg_daily_spend,
            budget: budget,
            spend_so_far: spend_so_far,
            category_variance: category_variance,
            monthly_total: monthly_total,
            overspend: overspend
        });

        await expense.save();

        return res.status(201).json({
            monthly_total: monthly_total,
            overspend: overspend
        })

    } catch (error) {
        console.log("Error in predict-expense controller", error);
        
        // If it's a validation error from ML backend, forward it
        if (error.response && error.response.status === 400) {
            return res.status(400).json({ 
                message: error.response.data.detail || "Invalid input data",
                error: error.response.data.detail || error.message 
            });
        }
        
        return res.status(500).json({ 
            message: "Internal Server Error!",
            error: error.message 
        });
    }
}

module.exports = predictExpense;