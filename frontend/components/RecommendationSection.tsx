"use client";

import { useState } from "react";
import API from "@/services/api";

interface Paper {
  title: string;
  category: string;
  summary: string;
  score: number;
}

export default function RecommendationSection() {

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(false);

  const getRecommendations = async () => {
    try {
      setLoading(true);

      const res = await API.post(
        "/recommend",
        {
          query,
        }
      );

      setResults(res.data);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-8 mb-10">

      <h2 className="text-3xl font-bold mb-2">
        Paper Recommendation Engine
      </h2>

      <p className="text-slate-400 mb-6">
        Discover relevant research papers based on your topic of interest.
      </p>

      <input
        type="text"
        placeholder="large language models, computer vision, robotics..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full bg-slate-900 border border-slate-600 rounded-xl p-4 text-white outline-none focus:border-cyan-400"
      />

      <button
        onClick={getRecommendations}
        className="mt-4 bg-purple-500 hover:bg-purple-400 text-white font-bold px-6 py-3 rounded-xl transition"
      >
        Recommend Papers
      </button>

      {loading && (
        <div className="mt-6 text-purple-400">
          Generating recommendations...
        </div>
      )}

      {!loading &&
        results.length === 0 &&
        query !== "" && (
          <div className="mt-6 text-slate-400">
            No recommendations found.
          </div>
        )}

      <div className="mt-8 space-y-4">

        {results.map((paper, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-700 rounded-xl p-5 hover:border-purple-400 transition"
          >
            <div className="flex justify-between items-start gap-6">

              <div className="flex-1">

                <h3 className="text-xl font-bold mb-2">
                  {paper.title}
                </h3>

                <span className="inline-block bg-purple-500/20 text-purple-300 px-3 py-1 rounded-lg text-sm mb-3">
                  {paper.category}
                </span>

                <p className="text-slate-400 leading-relaxed">
                  {paper.summary}
                </p>

              </div>

              <div>

                <div className="bg-purple-500 text-white px-4 py-2 rounded-xl font-bold text-lg">
                  {(paper.score * 100).toFixed(0)}%
                </div>

                <p className="text-xs text-slate-500 mt-2 text-center">
                  Match
                </p>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}