"use client";

import { useState } from "react";
import API from "@/services/api";

export default function CategoryPrediction() {

  const [text, setText] = useState("");
  const [prediction, setPrediction] =
    useState("");

  const predict = async () => {

    const res = await API.post(
      "/predict",
      {
        text,
      }
    );

    setPrediction(
      res.data.predicted_category
    );
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-8">

      <h2 className="text-3xl font-bold mb-4">
        Research Category Prediction
      </h2>

      <textarea
        rows={8}
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
        className="w-full bg-slate-900 border border-slate-600 rounded-xl p-4"
      />

      <button
        onClick={predict}
        className="mt-4 bg-cyan-500 text-black px-6 py-3 rounded-xl font-bold"
      >
        Predict Category
      </button>

      {prediction && (
        <div className="mt-6 bg-slate-900 border border-cyan-500 rounded-xl p-5">

          <p className="text-slate-400">
            Prediction
          </p>

          <h3 className="text-cyan-400 text-2xl font-bold mt-2">
            {prediction}
          </h3>

        </div>
      )}

    </div>
  );
}