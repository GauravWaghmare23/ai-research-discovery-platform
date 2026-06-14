"use client";

import { useEffect, useState } from "react";

import Hero from "@/components/Hero";
import StatsCards from "@/components/StatsCards";
import SemanticSearch from "@/components/SemanticSearch";
import RecommendationSection from "@/components/RecommendationSection";
import CategoryPrediction from "@/components/CategoryPrediction";

import API from "@/services/api";

interface Stats {
  total_papers: number;
  research_domains: number;
  model_accuracy: number;
  embeddings: number;
}

export default function Home() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await API.get("/stats");
        setStats(res.data);
      } catch (error) {
        console.error("Failed to load stats:", error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-cyan-400 text-xl font-semibold">
          Loading Research Platform...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      <div className="max-w-7xl mx-auto px-8 py-12">

        {/* HERO */}
        <Hero />

        {/* STATS */}
        {stats && (
          <StatsCards stats={stats} />
        )}

        {/* SEMANTIC SEARCH */}
        <SemanticSearch />

        {/* RECOMMENDATION ENGINE */}
        <RecommendationSection />

        {/* CATEGORY CLASSIFIER */}
        <CategoryPrediction />

      </div>

    </main>
  );
}