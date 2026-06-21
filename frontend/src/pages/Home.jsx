import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="mx-auto max-w-6xl space-y-12 py-8">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-medical/60 bg-white/5 px-4 py-2 text-sm text-ice shadow-glow">
            <span className="text-medical">Medical AI</span>
            <span>•</span>
            <span>Trustworthy results with explainability</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
              Explainable AI Guided Skin Disease Detection
            </h1>
            <p className="max-w-xl text-slate-300 sm:text-lg">
              Early Skin Disease Detection with Transparent Artificial Intelligence. Upload a skin image and explore deep learning results powered by Grad-CAM and SHAP insights.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/detection" className="btn-primary">
              Start Detection
            </Link>
            <Link to="/how-it-works" className="link-pill">
              Learn how it works
            </Link>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: 'Secure Uploads', subtitle: 'One-click image inference.' },
              { title: 'Explainable Heatmaps', subtitle: 'Visualize Grad-CAM overlays.' },
              { title: 'AI Transparency', subtitle: 'Understand SHAP contribution.' },
              { title: 'Clinical Awareness', subtitle: 'Focus on early disease signals.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl bg-[#0f2f5b] p-5 transition hover:-translate-y-1 hover:bg-[#134a8a]/90">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.title}</p>
                <p className="mt-3 text-base text-slate-100">{item.subtitle}</p>
              </div>
            ))}
          </div>
          <div className="rounded-3xl border border-slate-700 bg-[#061b3d]/80 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Project mission</p>
            <p className="mt-3 text-slate-200">Deliver a professional medical-themed interface that empowers patients and clinicians with early skin disease alerts and transparent AI reasoning.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
