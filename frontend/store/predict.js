import axiosInstance from '../utils/axios';
import { create } from 'zustand';

const usePredictStore = create((set) => ({
    expensePredict: 0,
    riskPredict: 0,
    predict: async (data) => {
        try {
            const res = await axiosInstance.post("/expenses/predict-expense", data);
            set({ 
                expensePredict: res.data.monthly_total,
                riskPredict: res.data.overspend 
            });
        } catch (error) {
            console.error("Error in predicting", error);
            // Extract error message from response
            const errorMessage = error.response?.data?.message || 
                                error.response?.data?.error || 
                                error.message || 
                                "Failed to get prediction. Please check your inputs.";
            throw new Error(errorMessage);
        }
    }
}));

export default usePredictStore;