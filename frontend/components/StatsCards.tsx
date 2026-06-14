interface Props {
  stats: {
    total_papers: number;
    research_domains: number;
    model_accuracy: number;
    embeddings: number;
  };
}

export default function StatsCards({
  stats,
}: Props) {
  return (
    <div className="grid md:grid-cols-4 gap-6 mb-12">

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-4xl font-bold text-cyan-400">
          {stats.total_papers.toLocaleString()}
        </h2>
        <p className="text-slate-400 mt-2">
          Research Papers
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-4xl font-bold text-cyan-400">
          {stats.research_domains}
        </h2>
        <p className="text-slate-400 mt-2">
          Research Domains
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-4xl font-bold text-cyan-400">
          {stats.model_accuracy}%
        </h2>
        <p className="text-slate-400 mt-2">
          Accuracy
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
        <h2 className="text-4xl font-bold text-cyan-400">
          {stats.embeddings}
        </h2>
        <p className="text-slate-400 mt-2">
          Embeddings
        </p>
      </div>

    </div>
  );
}