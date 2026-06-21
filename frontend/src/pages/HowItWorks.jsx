function HowItWorks() {
  const steps = [
    {
      title: 'Upload skin image',
      description: 'Submit a clear lesion photo using the detection page.',
    },
    {
      title: 'Image preprocessing',
      description: 'The backend normalizes and resizes the image for model inference.',
    },
    {
      title: 'Deep learning model analysis',
      description: 'A CNN evaluates skin patterns and identifies likely conditions.',
    },
    {
      title: 'Explainable AI analysis',
      description: 'Grad-CAM and SHAP reveal the model’s decision process.',
    },
    {
      title: 'Result generation',
      description: 'The system returns a diagnosis confidence score and visual insights.',
    },
  ];

  return (
    <section className="mx-auto max-w-6xl space-y-10 py-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-medical">Process overview</p>
        <h2 className="section-heading">How Explainable AI Detects Skin Disease</h2>
        <p className="section-subtitle">A transparent workflow built to help users understand every stage of the detection pipeline.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {steps.map((step, index) => (
          <div key={step.title} className="rounded-3xl border border-slate-700 bg-[#0f244b]/90 p-8 shadow-glow transition hover:-translate-y-1">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-medical text-xl font-bold text-white">{index + 1}</span>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            </div>
            <p className="mt-4 text-slate-300">{step.description}</p>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-slate-700 bg-white/5 p-8 shadow-glow">
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="rounded-3xl bg-[#0c2045] p-6 text-center">
            <p className="text-medical text-sm uppercase tracking-[0.24em]">1</p>
            <p className="mt-4 text-slate-200">Upload</p>
          </div>
          <div className="mx-auto h-1 w-full rounded-full bg-slate-700"></div>
          <div className="rounded-3xl bg-[#0c2045] p-6 text-center">
            <p className="text-medical text-sm uppercase tracking-[0.24em]">2</p>
            <p className="mt-4 text-slate-200">Analyze</p>
          </div>
          <div className="mx-auto h-1 w-full rounded-full bg-slate-700"></div>
          <div className="rounded-3xl bg-[#0c2045] p-6 text-center">
            <p className="text-medical text-sm uppercase tracking-[0.24em]">3</p>
            <p className="mt-4 text-slate-200">Explain</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
