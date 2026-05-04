
import joblib

model = joblib.load("ml/models/house_price_model.pkl")


sample = [[1600, 4, 3, 2, 3, 2]]

prediction = model.predict(sample)

print("Predicted Price:", prediction[0])