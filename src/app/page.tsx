export default function Home() {
  return (
    <main className="min-h-screen px-6 py-16 sm:px-10">
      <section className="mx-auto max-w-4xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
          CampusPilot AI
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
          Your academic life, organized.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Turn your courses and deadlines into a clearer plan for studying,
          preparing, and staying on track.
        </p>
        <div className="card mt-10 p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Welcome to CampusPilot</h2>
          <p className="mt-3 leading-7 text-slate-300">
            The app is deployed. Add your study materials and start planning
            your semester.
          </p>
        </div>
      </section>
    </main>
  );
}
