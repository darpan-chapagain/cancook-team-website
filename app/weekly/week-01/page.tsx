export default function Week01Page() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold">Week 01 Update</h1>

      <h2 className="mt-6 text-xl font-semibold">Accomplished</h2>
      <ul className="mt-2 list-disc pl-6">
        <li>Reviewed project overview and professor Q&A</li>
        <li>Discussed system scope and requirements</li>
        <li>Drafted initial ERD</li>
      </ul>

      <h2 className="mt-6 text-xl font-semibold">Unfinished</h2>
      <ul className="mt-2 list-disc pl-6">
        <li>Finalize ERD</li>
        <li>Begin backend entity implementation</li>
      </ul>

      <h2 className="mt-6 text-xl font-semibold">Hours</h2>
      <ul className="mt-2 list-disc pl-6">
        <li>Darpan — X hours</li>
        <li>Member 2 — X hours</li>
        <li>Member 3 — X hours</li>
      </ul>
    </main>
  );
}
