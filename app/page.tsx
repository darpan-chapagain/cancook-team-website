export default function HomePage() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">CanCook — Team Website</h1>

      <p className="mt-4 max-w-2xl text-lg">
        Public portal for weekly updates, team information, and project
        documentation for the CanCook term project.
      </p>

      <div className="mt-8 space-y-2">
        <a className="block underline" href="/team">
          Team Members →
        </a>
        <a className="block underline" href="/weekly">
          Weekly Updates →
        </a>
        <a className="block underline" href="/docs">
          Documents →
        </a>
      </div>
    </main>
  );
}
