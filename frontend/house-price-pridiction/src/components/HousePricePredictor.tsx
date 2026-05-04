import { useState } from "react";
import type { ChangeEvent } from "react";

type FormData = {
  area: string;
  bedrooms: string;
  bathrooms: string;
  parking: string;
  age: string;
  location_score: string;
};

type PredictionResponse = {
  predicted_price?: number;
  price?: number;
};

export default function HousePricePredictor() {
  const [formData, setFormData] = useState<FormData>({
    area: "",
    bedrooms: "",
    bathrooms: "",
    parking: "",
    age: "",
    location_score: "2",
  });

  const [predictedPrice, setPredictedPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const API_URL = "http://127.0.0.1:8000/predict";

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPredictedPrice(null);

    const payload = {
      area: Number(formData.area),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      parking: Number(formData.parking),
      age: Number(formData.age),
      location_score: Number(formData.location_score),
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(
          "Prediction request failed. Please check your FastAPI server.",
        );
      }

      const result: PredictionResponse = await response.json();

      setPredictedPrice(result.predicted_price ?? result.price ?? null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong while predicting price.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      area: "",
      bedrooms: "",
      bathrooms: "",
      parking: "",
      age: "",
      location_score: "2",
    });
    setPredictedPrice(null);
    setError("");
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="flex flex-col justify-center">
          <p className="mb-3 w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
            AI + Machine Learning Project
          </p>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            House Price <span className="text-cyan-300">Prediction</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
            Enter house details and get an estimated price using your trained
            Linear Regression model served through FastAPI.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 md:grid-cols-2">
              <InputField
                label="Area"
                name="area"
                type="number"
                placeholder="1600"
                value={formData.area}
                onChange={handleChange}
                suffix="sq ft"
              />

              <InputField
                label="Bedrooms"
                name="bedrooms"
                type="number"
                placeholder="4"
                value={formData.bedrooms}
                onChange={handleChange}
              />

              <InputField
                label="Bathrooms"
                name="bathrooms"
                type="number"
                placeholder="3"
                value={formData.bathrooms}
                onChange={handleChange}
              />

              <InputField
                label="Parking"
                name="parking"
                type="number"
                placeholder="2"
                value={formData.parking}
                onChange={handleChange}
              />

              <InputField
                label="Age"
                name="age"
                type="number"
                placeholder="3"
                value={formData.age}
                onChange={handleChange}
                suffix="years"
              />

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Location Score
                </label>
                <select
                  name="location_score"
                  value={formData.location_score}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white"
                >
                  <option value="1">1 - Low</option>
                  <option value="2">2 - Medium</option>
                  <option value="3">3 - High</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3">
              <button type="submit" disabled={loading}>
                {loading ? "Predicting..." : "Predict Price"}
              </button>

              <button type="button" onClick={resetForm}>
                Reset
              </button>
            </div>
          </form>

          {error && <p>{error}</p>}

          {predictedPrice !== null && !error && (
            <div>
              <p>Estimated House Price</p>
              <h2>{formatPrice(predictedPrice)}</h2>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

type InputFieldProps = {
  label: string;
  name: keyof FormData;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  suffix?: string;
};

function InputField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  suffix,
}: InputFieldProps) {
  return (
    <div>
      <label>{label}</label>
      <div className="relative">
        <input
          required
          min={0}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        {suffix && <span>{suffix}</span>}
      </div>
    </div>
  );
}
