function Explainability() {
  const cards = [
    {
      title: 'Grad-CAM',
      description: 'A visual heatmap showing which image regions most influenced the CNN prediction.',
    },
    {
      title: 'SHAP',
      description: 'A value-based explanation method that attributes importance to pixels or features.',
    },
    {
      title: 'Transparent AI',
      description: 'Combine visual and numeric explanations so clinicians can trust model guidance.',
    },
  ];

  return (
    <section className="mx-auto max-w-6xl space-y-10 py-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-medical">Explainable intelligence</p>
        <h2 className="section-heading">Why grad-cam and SHAP matter</h2>
        <p className="section-subtitle">We surface the neural model’s reasoning so users can inspect both spatial focus and feature contributions.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.title} className="rounded-3xl border border-slate-700 bg-white/5 p-8 shadow-glow transition hover:-translate-y-1 hover:bg-[#0a2e53]/90">
            <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
            <p className="mt-4 text-slate-300">{card.description}</p>
          </article>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-700 bg-[#081a3f]/90 p-8 shadow-glow">
        <h3 className="text-2xl font-semibold text-white">Explainable AI workflow</h3>
        <div className="mt-6 space-y-5 text-slate-300">
          <p><strong>1. Model inference:</strong> The CNN evaluates image texture and lesion structure.</p>
          <p><strong>2. Grad-CAM overlay:</strong> A heatmap highlights the skin regions most responsible for the decision.</p>
          <p><strong>3. SHAP attribution:</strong> Pixel-level or feature-level contributions are reported to explain confidence.</p>
          <p><strong>4. Actionable insight:</strong> Clinicians can compare the prediction against the highlighted regions and summary values.</p>
        </div>
      </div>
    </section>
  );
}

export default Explainability;
