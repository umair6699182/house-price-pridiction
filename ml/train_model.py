import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

df = pd.read_csv("ml/data/house_price_data_100.csv")

X = df.drop("price", axis=1)
y = df["price"]

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, "ml/models/house_price_model.pkl")

print("Model trained and saved!")