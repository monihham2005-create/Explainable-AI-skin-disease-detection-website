function About() {
  return (
    <section className="mx-auto max-w-6xl space-y-10 py-8">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-medical">About the initiative</p>
        <h2 className="section-heading">Skin health matters, and AI can make it visible.</h2>
        <p className="section-subtitle">
          Discover the fundamentals of skin disease, the importance of early detection, and how artificial intelligence supports modern healthcare with transparent results.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-700 bg-white/5 p-8 shadow-glow transition hover:-translate-y-1 hover:bg-[#0a2e53]/90">
          <p className="text-medical text-sm uppercase tracking-[0.24em]">What is skin disease?</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">A broad spectrum of conditions</h3>
          <p className="mt-3 text-slate-300">Skin disease includes infections, cancers, inflammations, and other dermatological conditions that can benefit from faster, early detection.</p>
        </article>
        <article className="rounded-3xl border border-slate-700 bg-white/5 p-8 shadow-glow transition hover:-translate-y-1 hover:bg-[#0a2e53]/90">
          <p className="text-medical text-sm uppercase tracking-[0.24em]">Early detection</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Improves outcomes</h3>
          <p className="mt-3 text-slate-300">Timely diagnosis is critical for effective treatment. AI helps identify suspicious lesions more quickly and consistently.</p>
        </article>
        <article className="rounded-3xl border border-slate-700 bg-white/5 p-8 shadow-glow transition hover:-translate-y-1 hover:bg-[#0a2e53]/90">
          <p className="text-medical text-sm uppercase tracking-[0.24em]">AI in healthcare</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Supporting clinicians</h3>
          <p className="mt-3 text-slate-300">Explainable AI increases trust by showing why a model made a decision, making it easier to integrate into clinical workflows.</p>
        </article>
      </div>
    </section>
  );
}

export default About;
