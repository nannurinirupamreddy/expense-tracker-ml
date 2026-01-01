import { useEffect, useState } from "react"
import { Route, Routes, useNavigate } from "react-router-dom"
import usePredictStore from "../store/predict"
import PredictionPage from "./pages/PredictionPage"
import HomePage from "./pages/HomePage"
function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/predict" element={<PredictionPage />} />
      </Routes>
    </>
  )
}

export default App
