# Smart Expense Analyzer (ML + MERN Backend)

Smart Expense Analyzer is a backend-focused full-stack project that integrates
basic machine learning models with a MERN-style architecture.

This project was built to learn how ML models are **trained, served via APIs,
and integrated into real backend systems**, not just trained in notebooks.

---

## 🚀 What This Project Does

- Predicts **estimated monthly spending** using Linear Regression
- Predicts **overspending risk** using Logistic Regression
- Stores user input + predictions in MongoDB for future retraining
- Separates ML logic from backend using a FastAPI microservice

---

## 🧠 Machine Learning (Beginner-Friendly)

This project uses **basic ML models** that I recently learned:

- Linear Regression
- Logistic Regression
- K-Nearest Neighbors (KNN)
- Feature scaling with StandardScaler
- Model serialization using `.pkl` files

⚠️ This is **not deep learning** — the focus is on **ML integration**, not complex models.

---

## 🏗️ Architecture

React (planned)
↓
Node.js + Express
↓
FastAPI (ML microservice)
↓
Scikit-learn models (.pkl)

- Node.js handles API logic and MongoDB storage
- FastAPI serves trained ML models
- MongoDB stores inputs + predictions for offline retraining

---

## 🗃️ Data Storage (MongoDB)

Each request stores:
- Input features (spending behavior)
- Model predictions
- Timestamps for future retraining

This allows the models to be **retrained later using real collected data**.

---

## 🛠️ Tech Stack

**Backend**
- Node.js
- Express.js
- MongoDB + Mongoose

**Machine Learning**
- Python
- Scikit-learn
- FastAPI
- Joblib

**Frontend**
- React
- TailwindCSS
- DaisyUI

---

## 📌 Why This Project

The goal of this project was to:
- Learn how ML models are used in real backend systems
- Practice microservice-based architecture
- Understand how data collection helps improve ML models over time

This project is intentionally simple on the ML side and strong on integration.

---

## 📈 Future Improvements

- Periodic model retraining
- Deployment
