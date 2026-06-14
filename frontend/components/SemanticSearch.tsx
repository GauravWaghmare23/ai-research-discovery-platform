"use client";

import { useState } from "react";
import API from "@/services/api";

export default function SemanticSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    setLoading(true);

    const res = await API.post(
      "/search",
      {
        query,
      }
    );

    setResults(res.data);
    setLoading(false);
  };

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-3xl p-8 mb-10">

      <h2 className="text-3xl font-bold mb-2">
        Semantic Research Search
      </h2>

      <input
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        placeholder="transformer language models"
        className="w-full bg-slate-900 border border-slate-600 rounded-xl p-4"
      />

      <button
        onClick={search}
        className="mt-4 bg-cyan-500 text-black px-6 py-3 rounded-xl font-bold"
      >
        Search Papers
      </button>

      {loading && (
        <p className="mt-4">
          Searching...
        </p>
      )}

      <div className="mt-6 space-y-4">

        {results.map((paper, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-700 rounded-xl p-5"
          >
            <div className="flex justify-between">

              <div>

                <h3 className="font-bold text-xl">
                  {paper.title}
                </h3>

                <p className="text-cyan-400 mt-2">
                  {paper.category}
                </p>

                <p className="text-slate-400 mt-4">
                  {paper.summary}
                </p>

              </div>

              <div>
                <span className="bg-cyan-500 text-black px-3 py-2 rounded-lg font-bold">
                  {(paper.score * 100).toFixed(0)}%
                </span>
              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}