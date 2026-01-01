import React from 'react'
import usePredictStore from '../../store/predict'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function HomePage() {
    const { expensePredict, riskPredict, predict } = usePredictStore();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
      day_of_month: "",
      transactions_so_far: "",
      avg_daily_spend: "",
      budget: "",
      spend_so_far: "",
      category_variance: ""
    })
    const [error, setError] = useState("");
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setError("");
      
      // Validate that all fields are filled and not zero
      const values = Object.values(formData);
      const allEmpty = values.every(val => val === "" || val === 0 || val === null || val === undefined);
      const allZero = values.every(val => Number(val) === 0);
      
      if (allEmpty || allZero) {
        setError("Please fill in all fields with valid values (at least one field must be greater than 0)");
        return;
      }
      
      // Check if any field is empty
      const hasEmpty = values.some(val => val === "" || val === null || val === undefined);
      if (hasEmpty) {
        setError("Please fill in all fields");
        return;
      }
      
      try {
        // Convert all values to numbers
        const numericData = {
          day_of_month: Number(formData.day_of_month),
          transactions_so_far: Number(formData.transactions_so_far),
          avg_daily_spend: Number(formData.avg_daily_spend),
          budget: Number(formData.budget),
          spend_so_far: Number(formData.spend_so_far),
          category_variance: Number(formData.category_variance)
        };
        
        await predict(numericData);
        navigate("/predict");
      } catch (error) {
        console.error("Error submitting form:", error);
        setError(error.message || "Failed to submit prediction. Please try again.");
      }
    }
  
    return (
      <>
        <header className="p-4 max-w-full m-0">
          <div className="">
            <h1 className="text-3xl font-bold headings text-white">Expense & Risk Predictor</h1>
          </div>
        </header>
        <main className="max-w-full max-h-full">
          <div className="flex justify-center items-center">
            <form className='space-y-4' onSubmit={handleSubmit}>
              <div className="">
                <label htmlFor="day_of_month" className="block font-medium text-white-600 mb-1 headings">Enter day of month</label>
                <input type="number"
                       id="day_of_month"
                       placeholder="Day of month" 
                       className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#fff] focus:border-transparent"
                       onChange={(e) => setFormData({...formData, day_of_month: e.target.value})}
                       value={formData.day_of_month}/>
              </div>
              <div className="">
                <label htmlFor="transactions_so_far" className="block font-medium text-white-600 mb-1 headings">Enter transactions so far</label>
                <input type="number" 
                       id="transactions_so_far" 
                       placeholder="Transactions so far" 
                       className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#fff] focus:border-transparent"
                       onChange={(e) => setFormData({...formData, transactions_so_far: e.target.value})}
                       value={formData.transactions_so_far}/>
              </div>
              <div className="">
                <label htmlFor="avg_daily_spend" className="block font-medium text-white-600 mb-1 headings">Enter average daily spend</label>
                <input type="number" 
                       id="avg_daily_spend" 
                       placeholder="Average daily spend" 
                       className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#fff] focus:border-transparent"
                       onChange={(e) => setFormData({...formData, avg_daily_spend: e.target.value})}
                       value={formData.avg_daily_spend}/>
              </div>
              <div className="">
                <label htmlFor="budget" className="block font-medium text-white-600 mb-1 headings">Enter budget</label>
                <input type="number" 
                       id="budget" 
                       placeholder="Budget" 
                       className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#fff] focus:border-transparent"
                       onChange={(e) => setFormData({...formData, budget: e.target.value})}
                       value={formData.budget}/>
              </div>
              <div className="">
                <label htmlFor="spend_so_far" className="block font-medium text-white-600 mb-1 headings">Enter spend so far</label>
                <input type="number" 
                       id="spend_so_far" 
                       placeholder="Spend so far" 
                       className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#fff] focus:border-transparent"
                       onChange={(e) => setFormData({...formData, spend_so_far: e.target.value})}
                       value={formData.spend_so_far}/>
              </div>
              <div className="">
                <label htmlFor="category_variance" className="block font-medium text-white-600 mb-1 headings">Enter cateory variance</label>
                <input type="number" 
                       id="category_variance" 
                       placeholder="Category variance" 
                       className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#fff] focus:border-transparent"
                       onChange={(e) => setFormData({...formData, category_variance: e.target.value})}
                       value={formData.category_variance}/>
              </div>
              {error && (
                <div className="text-red-500 text-sm mt-2">
                  {error}
                </div>
              )}
              <button type="submit" 
                      className='bg-[#fff] text-black w-full rounded-md py-2 font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'>
                Submit
              </button>
            </form>
          </div>
        </main>
      </>
  )
}

export default HomePage