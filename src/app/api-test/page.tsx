import { Suspense } from "react";
import { apiFetch } from "../../lib/api";

async function HomesData() {
  let homes: unknown = null;
  let count: unknown = null;
  let errorMessage: string | null = null;

  try {
    [homes, count] = await Promise.all([
      apiFetch("/homes?limit=4"),
      apiFetch("/homes/count"),
    ]);
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Unknown error";
  }

  if (errorMessage) {
    return (
      <div
        role="alert"
        className="rounded-lg bg-red-100 p-6 text-red-700"
      >
        <h2 className="mb-2 text-xl font-bold">
          API connection failed
        </h2>

        <p>{errorMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-green-100 p-6 text-green-700">
        <h2 className="text-xl font-bold">
          API connection successful!
        </h2>

        <p>Homes data loaded successfully.</p>
      </div>

      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Total properties
        </h2>

        <pre>
          {JSON.stringify(count, null, 2)}
        </pre>
      </div>

      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-4 text-xl font-bold">
          First 4 properties
        </h2>

        <pre className="overflow-auto rounded-lg bg-slate-900 p-6 text-sm text-green-400">
          {JSON.stringify(homes, null, 2)}
        </pre>
      </div>
    </div>
  );
}

export default function ApiTestPage() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-2 text-4xl font-bold text-slate-900">
          Din Mægler
        </h1>

        <p className="mb-8 text-slate-600">
          Backend API Integration Test
        </p>

        <Suspense fallback={<p>Loading properties...</p>}>
          <HomesData />
        </Suspense>
      </div>
    </main>
  );
}