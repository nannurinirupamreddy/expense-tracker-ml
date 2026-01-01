const axios = require('../utils/axios');

async function findSimilarUsers(req, res) {
    const { avg_daily_spend, transactions_so_far, category_variance } = req.body;

    try {
        const response = await axios.post('/similar-users', {
            avg_daily_spend,
            transactions_so_far,
            category_variance
        });

        return res.status(200).json({
            neighbor_indices: response.data.neighbor_indices,
            distances: response.data.distances
        });

    } catch (error) {
        console.log("Error in similar-users controller", error);
        return res.status(500).json({ message: "Internal Server Error!" });
    }
}

module.exports = findSimilarUsers;

