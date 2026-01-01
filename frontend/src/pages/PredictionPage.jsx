import React from 'react'
import usePredictStore from '../../store/predict'
import { Navigate } from 'react-router-dom';

function PredictionPage() {
  const { expensePredict, riskPredict } = usePredictStore();
  // Check if predictions have been made (expensePredict should always have a value if prediction was made)
  const hasPredictions = expensePredict !== 0;
  
  return (
    <>
    {hasPredictions ? (
        <div className='flex flex-col items-center justify-center h-screen'>
            <h1 className='text-2xl font-bold'>Expense Prediction: {expensePredict}</h1>
            <h1 className='text-2xl font-bold'>Risk Prediction: {riskPredict}</h1>
        </div>
    ) : (<Navigate to="/" />)}
    </>
  );
}

export default PredictionPage;