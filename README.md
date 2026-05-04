# House Price Prediction Project

This is a full-stack Machine Learning project that predicts house prices based on input features.  
The project includes:

- Machine Learning model training
- Prediction script
- FastAPI backend API
- Vite frontend application
- Dataset and trained model files

---

## Project Structure

```bash
house-price-prediction/
│
├── ml/
│   ├── data/
│   │   └── house_price_data_100.csv
│   │
│   ├── notebooks/
│   │   └── experiment.ipynb
│   │
│   ├── models/
│   │   └── house_price_model.pkl
│   │
│   ├── train_model.py
│   ├── predict.py
│   └── api.py
│
├── frontend/
│   └── src/
│
├── README.md
└── .gitignore
How the Project Works

The project works in four main steps:

A dataset is stored inside the ml/data/ folder.
The machine learning model is trained using train_model.py.
The trained model is saved as house_price_model.pkl.
The frontend sends user input to the backend API, and the API returns the predicted house price.
Dataset

The dataset is located here:

ml/data/house_price_data_100.csv

This file contains house-related features such as:

Area
Bedrooms
Bathrooms
Location or other property details
Price

The model learns from this data and predicts the price of a house based on new input values.

Machine Learning Workflow
1. Experiment Notebook

The notebook is located here:

ml/notebooks/experiment.ipynb

This notebook is used for:

Loading the dataset
Exploring the data
Cleaning the data
Testing different ML models
Checking model accuracy
2. Train the Model

The training script is:

ml/train_model.py

Run it using:

cd ml
python train_model.py

This script:

Reads the dataset
Splits the data into training and testing sets
Trains the machine learning model
Saves the trained model inside:
ml/models/house_price_model.pkl
3. Make Predictions

The prediction script is:

ml/predict.py

This script loads the saved model and predicts the house price based on input values.

Run it using:

cd ml
python predict.py
Backend API

The backend API file is:

ml/api.py

This API loads the trained model and provides an endpoint for predictions.

Run the API using:

cd ml
uvicorn api:app --reload

After running, the API will be available at:

http://127.0.0.1:8000

API documentation will be available at:

http://127.0.0.1:8000/docs
Frontend

The frontend is built using Vite.

Go to the frontend folder:

cd frontend

Install dependencies:

npm install

Run the frontend:

npm run dev

The frontend will usually run at:

http://localhost:5173

The frontend collects user input and sends it to the backend API.
The backend returns the predicted price, and the frontend displays the result.

Complete Setup Guide
Step 1: Clone the Repository
git clone https://github.com/umair6699182/house-price-prediction.git
cd house-price-prediction
Step 2: Create Python Virtual Environment
python -m venv venv

Activate it:

For Windows:

venv\Scripts\activate

For Mac/Linux:

source venv/bin/activate
Step 3: Install Python Dependencies
pip install pandas numpy scikit-learn fastapi uvicorn joblib
Step 4: Train the ML Model
cd ml
python train_model.py

This will generate the trained model file:

ml/models/house_price_model.pkl
Step 5: Start Backend API
uvicorn api:app --reload

Backend will run on:

http://127.0.0.1:8000
Step 6: Start Frontend

Open a new terminal:

cd frontend
npm install
npm run dev

Frontend will run on:

http://localhost:5173
Example Flow
User opens the frontend.
User enters house details.
Frontend sends data to FastAPI backend.
Backend loads the ML model.
Model predicts the house price.
Backend sends result back to frontend.
Frontend displays the predicted price.
Important Files
File	Purpose
ml/data/house_price_data_100.csv	Dataset
ml/notebooks/experiment.ipynb	Data analysis and experimentation
ml/train_model.py	Trains the ML model
ml/predict.py	Makes predictions using trained model
ml/api.py	FastAPI backend
ml/models/house_price_model.pkl	Saved trained model
frontend/	Vite frontend app
Git Ignore

Make sure your .gitignore includes:

# Python
__pycache__/
*.pyc
venv/

# Jupyter
.ipynb_checkpoints/

# Node / Vite
frontend/node_modules/
frontend/dist/

# Environment files
.env

# OS files
.DS_Store

If your model file is very large, you can also ignore:

*.pkl
Technologies Used
Python
Pandas
NumPy
Scikit-learn
FastAPI
Uvicorn
Joblib / Pickle
Vite
React
JavaScript
HTML / CSS
Future Improvements
Add more training data
Improve model accuracy
Add better frontend design
Add form validation
Deploy frontend on Vercel
Deploy backend on Render or Railway
Add database support
Add user authentication
Author

Developed by Umair Malik.


Replace this line:

```md
https://github.com/umair6699182/house-price-prediction.git
