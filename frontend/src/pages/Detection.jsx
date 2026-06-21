import { useState } from 'react';

const backendUrl = 'http://localhost:8000/api/predict';

function Detection() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!file) {
      setError('Please choose an image to analyze.');
      return;
    }
    setError('');
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);
    try {
      const response = await fetch(backendUrl, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.detail || 'Prediction failed.');
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('Unable to reach the backend API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-10 py-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-medical">Detection hub</p>
        <h2 className="section-heading">Upload a skin image for AI analysis</h2>
        <p className="section-subtitle">Get model predictions, Grad-CAM visualization, and SHAP explainability in a coherent medical-themed workflow.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-700 bg-[#081732]/90 p-8 shadow-glow">
          <label className="mb-3 block text-sm font-medium text-slate-200">Select a skin image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full rounded-2xl border border-slate-600 bg-[#0d2f5f]/90 px-4 py-3 text-slate-100 outline-none transition focus:border-medical"
          />
          <button
            type="submit"
            className="btn-primary mt-6 w-full"
            disabled={loading}
          >
            {loading ? 'Analyzing...' : 'Run Detection'}
          </button>
          {error && <p className="mt-4 text-sm text-rose-300">{error}</p>}
          <div className="mt-8 space-y-4 rounded-3xl border border-slate-700 bg-[#0b1f42]/90 p-6">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Tips for upload</p>
            <ul className="list-disc space-y-2 pl-5 text-slate-300">
              <li>Use well-lit, focused photos with minimal blur.</li>
              <li>Ensure the lesion is clearly visible and centered.</li>
              <li>Do not use photos with heavy filters or overlays.</li>
            </ul>
          </div>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-700 bg-[#081732]/90 p-6 shadow-glow">
            <h3 className="text-xl font-semibold text-white">Preview</h3>
            {preview ? (
              <img src={preview} alt="Selected preview" className="mt-4 w-full rounded-3xl object-cover shadow-xl" />
            ) : (
              <div className="mt-4 rounded-3xl border border-dashed border-slate-600 bg-[#0b233f]/80 p-14 text-center text-slate-400">
                Choose an image to preview the selected lesion here.
              </div>
            )}
          </div>

          {result && (
            <div className="rounded-3xl border border-slate-700 bg-[#081732]/90 p-6 shadow-glow">
              <h3 className="text-xl font-semibold text-white">Prediction result</h3>
              <p className="mt-4 text-slate-300">Label: <span className="font-semibold text-white">{result.label}</span></p>
              <p className="mt-2 text-slate-300">Confidence: <span className="font-semibold text-white">{result.confidence * 100}%</span></p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-[#0d2a5c]/90 p-4 text-slate-200">
                  <p className="text-sm uppercase tracking-[0.24em] text-medical">Grad-CAM</p>
                  <img src={result.gradcam} alt="Grad-CAM overlay" className="mt-4 w-full rounded-3xl" />
                </div>
                <div className="rounded-3xl bg-[#0d2a5c]/90 p-4 text-slate-200">
                  <p className="text-sm uppercase tracking-[0.24em] text-medical">SHAP insight</p>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{result.shap?.note || 'Explainable score map generated for model reasoning.'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Detection;
